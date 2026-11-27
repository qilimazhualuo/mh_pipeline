use std::collections::HashSet;
use std::io::{BufRead, BufReader, Read};
use std::path::{Path, PathBuf};
use std::process::Child;
use std::sync::mpsc::{self, Receiver, Sender};
use std::sync::{Arc, Mutex};
use std::thread;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

use crate::process_util::{
    kill_process_tree, spawn_yarn_workspace, wait_for_process_gone,
};
use crate::selection::{load_last_selection, save_last_selection};
use crate::workspace::Target;

pub const MAX_LOG_LINES: usize = 4000;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ServiceState {
    Idle,
    Starting,
    Running,
    Restarting,
    Stopping,
    Stopped,
    Crashed,
}

impl ServiceState {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Idle => "idle",
            Self::Starting => "starting",
            Self::Running => "running",
            Self::Restarting => "restarting",
            Self::Stopping => "stopping",
            Self::Stopped => "stopped",
            Self::Crashed => "crashed",
        }
    }

    pub fn is_active(self) -> bool {
        matches!(
            self,
            Self::Starting | Self::Running | Self::Restarting | Self::Stopping
        )
    }

    pub fn glyph(self) -> &'static str {
        match self {
            Self::Idle | Self::Stopped => "○",
            Self::Starting => "◐",
            Self::Running => "●",
            Self::Restarting => "◑",
            Self::Stopping => "◒",
            Self::Crashed => "✖",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LogTone {
    Normal,
    Warn,
}

#[derive(Debug, Clone)]
pub struct LogEntry {
    pub time: String,
    pub text: String,
    pub tone: LogTone,
    pub service_index: isize,
}

#[derive(Debug)]
pub struct Service {
    pub package_name: String,
    pub label: String,
    pub kind: String,
    pub state: ServiceState,
    pub run_token: u64,
    pub logs: Vec<LogEntry>,
    pub child: Option<Child>,
    pub pid: Option<u32>,
}

#[derive(Debug, Clone)]
pub struct ShutdownProgress {
    pub total: usize,
    pub done: usize,
    pub current_label: Option<String>,
    pub finished: bool,
}

enum BgEvent {
    Log {
        service_index: isize,
        text: String,
        tone: LogTone,
    },
    ProcessExited {
        service_index: usize,
        run_token: u64,
        exit_code: Option<i32>,
    },
    ProcessError {
        service_index: usize,
        run_token: u64,
        message: String,
    },
    ForceStopped {
        service_index: usize,
        crashed: bool,
    },
    ShutdownProgress {
        done: usize,
        current_label: Option<String>,
    },
    ShutdownFinished {
        total: usize,
    },
}

pub struct Runtime {
    monorepo_root: PathBuf,
    selection_file_path: PathBuf,
    script_name: String,
    services: Vec<Service>,
    all_logs: Vec<LogEntry>,
    selected_names: HashSet<String>,
    event_tx: Sender<BgEvent>,
    event_rx: Receiver<BgEvent>,
    shutting_down: bool,
    shutdown_progress: Option<ShutdownProgress>,
    booting: bool,
    /// 后台关停线程是否还在跑
    shutdown_thread_alive: Arc<Mutex<bool>>,
}

impl Runtime {
    pub fn new(monorepo_root: PathBuf, targets: Vec<Target>, script_name: String) -> Self {
        let selection_file_path = monorepo_root.join(".dev-selection.json");
        let available: HashSet<String> = targets
            .iter()
            .map(|target| target.package_name.clone())
            .collect();
        let restored = load_last_selection(&selection_file_path)
            .into_iter()
            .filter(|name| available.contains(name))
            .collect::<Vec<_>>();
        let selected_names = if restored.is_empty() {
            available
        } else {
            restored.into_iter().collect()
        };

        let services = targets
            .into_iter()
            .map(|target| Service {
                package_name: target.package_name,
                label: target.label,
                kind: target.kind,
                state: ServiceState::Idle,
                run_token: 0,
                logs: Vec::new(),
                child: None,
                pid: None,
            })
            .collect();

        let (event_tx, event_rx) = mpsc::channel();
        Self {
            monorepo_root,
            selection_file_path,
            script_name,
            services,
            all_logs: Vec::new(),
            selected_names,
            event_tx,
            event_rx,
            shutting_down: false,
            shutdown_progress: None,
            booting: false,
            shutdown_thread_alive: Arc::new(Mutex::new(false)),
        }
    }

    pub fn services(&self) -> &[Service] {
        &self.services
    }

    pub fn all_logs(&self) -> &[LogEntry] {
        &self.all_logs
    }

    pub fn selected_names(&self) -> &HashSet<String> {
        &self.selected_names
    }

    pub fn is_selected(&self, package_name: &str) -> bool {
        self.selected_names.contains(package_name)
    }

    pub fn running_count(&self) -> usize {
        self.services
            .iter()
            .filter(|service| service.state.is_active())
            .count()
    }

    pub fn is_shutting_down(&self) -> bool {
        self.shutting_down
    }

    pub fn shutdown_progress(&self) -> Option<&ShutdownProgress> {
        self.shutdown_progress.as_ref()
    }

    pub fn service_logs(&self, service_index: usize) -> &[LogEntry] {
        self.services
            .get(service_index)
            .map(|service| service.logs.as_slice())
            .unwrap_or(&[])
    }

    pub fn poll_events(&mut self) {
        while let Ok(event) = self.event_rx.try_recv() {
            self.handle_event(event);
        }
    }

    fn handle_event(&mut self, event: BgEvent) {
        match event {
            BgEvent::Log {
                service_index,
                text,
                tone,
            } => self.append_log(service_index, text, tone),
            BgEvent::ProcessExited {
                service_index,
                run_token,
                exit_code,
            } => {
                if let Some(service) = self.services.get_mut(service_index) {
                    if service.run_token == run_token {
                        service.child = None;
                        service.pid = None;
                    }
                }
                self.on_process_exited(service_index, run_token, exit_code);
            }
            BgEvent::ProcessError {
                service_index,
                run_token,
                message,
            } => {
                if let Some(service) = self.services.get_mut(service_index) {
                    if service.run_token != run_token {
                        return;
                    }
                    service.child = None;
                    service.pid = None;
                    service.state = ServiceState::Crashed;
                }
                let label = self
                    .services
                    .get(service_index)
                    .map(|service| service.label.clone())
                    .unwrap_or_else(|| "?".to_string());
                self.append_log(
                    service_index as isize,
                    format!("⚠ {label} 启动失败: {message}"),
                    LogTone::Warn,
                );
            }
            BgEvent::ForceStopped {
                service_index,
                crashed,
            } => {
                if let Some(service) = self.services.get_mut(service_index) {
                    service.child = None;
                    service.pid = None;
                    service.state = if crashed {
                        ServiceState::Crashed
                    } else {
                        ServiceState::Stopped
                    };
                }
            }
            BgEvent::ShutdownProgress {
                done,
                current_label,
            } => {
                let total = self
                    .shutdown_progress
                    .as_ref()
                    .map(|progress| progress.total)
                    .unwrap_or(done);
                self.shutdown_progress = Some(ShutdownProgress {
                    total,
                    done,
                    current_label,
                    finished: false,
                });
            }
            BgEvent::ShutdownFinished { total } => {
                self.shutdown_progress = Some(ShutdownProgress {
                    total,
                    done: total,
                    current_label: None,
                    finished: true,
                });
                if let Ok(mut alive) = self.shutdown_thread_alive.lock() {
                    *alive = false;
                }
            }
        }
    }

    fn on_process_exited(&mut self, service_index: usize, run_token: u64, exit_code: Option<i32>) {
        let Some(service) = self.services.get(service_index) else {
            return;
        };
        if service.run_token != run_token {
            return;
        }
        let label = service.label.clone();
        let previous_state = service.state;
        let exit_text = match exit_code {
            Some(code) => format!("code={code}"),
            None => "signal=?".to_string(),
        };
        let intentional = self.shutting_down
            || matches!(
                previous_state,
                ServiceState::Restarting | ServiceState::Stopping
            );
        let was_restarting = previous_state == ServiceState::Restarting;

        if intentional {
            if !was_restarting {
                if let Some(service) = self.services.get_mut(service_index) {
                    service.state = ServiceState::Stopped;
                }
            }
            self.append_dev(service_index as isize, format!("已结束 ({exit_text})"));
            return;
        }

        let crashed = exit_code.map(|code| code != 0).unwrap_or(true);
        if let Some(service) = self.services.get_mut(service_index) {
            service.state = if crashed {
                ServiceState::Crashed
            } else {
                ServiceState::Stopped
            };
        }
        if crashed {
            self.append_log(
                service_index as isize,
                format!("⚠ {label} 意外挂掉 ({exit_text})，按 r 可重启"),
                LogTone::Warn,
            );
        } else {
            self.append_dev(service_index as isize, format!("已退出 ({exit_text})"));
        }
    }

    fn format_clock() -> String {
        let duration = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap_or_default();
        let total_secs = duration.as_secs();
        // 本地时区懒得精确，用 UTC+8 凑合显示
        let local_secs = total_secs.wrapping_add(8 * 3600);
        let hours = (local_secs / 3600) % 24;
        let minutes = (local_secs / 60) % 60;
        let seconds = local_secs % 60;
        format!("{hours:02}:{minutes:02}:{seconds:02}")
    }

    fn append_log(&mut self, service_index: isize, text: String, tone: LogTone) {
        let entry = LogEntry {
            time: Self::format_clock(),
            text,
            tone,
            service_index,
        };
        self.all_logs.push(LogEntry {
            time: entry.time.clone(),
            text: entry.text.clone(),
            tone: entry.tone,
            service_index,
        });
        if self.all_logs.len() > MAX_LOG_LINES * 2 {
            let drain_count = self.all_logs.len() - MAX_LOG_LINES * 2;
            self.all_logs.drain(0..drain_count);
        }
        if service_index >= 0 {
            if let Some(service) = self.services.get_mut(service_index as usize) {
                service.logs.push(entry);
                if service.logs.len() > MAX_LOG_LINES {
                    let drain_count = service.logs.len() - MAX_LOG_LINES;
                    service.logs.drain(0..drain_count);
                }
            }
        }
    }

    fn append_dev(&mut self, service_index: isize, message: impl Into<String>) {
        self.append_log(service_index, format!("[dev] {}", message.into()), LogTone::Normal);
    }

    fn pipe_output(
        event_tx: Sender<BgEvent>,
        service_index: usize,
        run_token: u64,
        reader: impl BufRead + Send + 'static,
    ) {
        thread::spawn(move || {
            let mut pending = String::new();
            let mut buffered = BufReader::new(reader);
            loop {
                let mut chunk = [0_u8; 4096];
                match buffered.read(&mut chunk) {
                    Ok(0) => break,
                    Ok(size) => {
                        pending.push_str(&String::from_utf8_lossy(&chunk[..size]));
                        while let Some(newline_at) = pending.find('\n') {
                            let mut line = pending[..newline_at].to_string();
                            if line.ends_with('\r') {
                                line.pop();
                            }
                            let _ = event_tx.send(BgEvent::Log {
                                service_index: service_index as isize,
                                text: line,
                                tone: LogTone::Normal,
                            });
                            pending = pending[newline_at + 1..].to_string();
                        }
                    }
                    Err(_) => break,
                }
            }
            if !pending.is_empty() {
                let _ = event_tx.send(BgEvent::Log {
                    service_index: service_index as isize,
                    text: pending,
                    tone: LogTone::Normal,
                });
            }
            let _ = run_token;
        });
    }

    fn attach_process(&mut self, service_index: usize, mut child: Child) {
        let run_token = self.services[service_index].run_token;
        let event_tx = self.event_tx.clone();

        if let Some(stdout) = child.stdout.take() {
            Self::pipe_output(event_tx.clone(), service_index, run_token, BufReader::new(stdout));
        }
        if let Some(stderr) = child.stderr.take() {
            Self::pipe_output(event_tx.clone(), service_index, run_token, BufReader::new(stderr));
        }

        self.services[service_index].pid = Some(child.id());
        // child 挪到 wait 线程；pid 留着杀树
        let wait_tx = event_tx;
        thread::spawn(move || {
            let exit_code = match child.wait() {
                Ok(status) => status.code(),
                Err(_) => None,
            };
            let _ = wait_tx.send(BgEvent::ProcessExited {
                service_index,
                run_token,
                exit_code,
            });
        });
        self.services[service_index].child = None;
    }

    fn spawn_service(&mut self, service_index: usize) {
        let Some(service) = self.services.get_mut(service_index) else {
            return;
        };
        service.run_token += 1;
        service.state = ServiceState::Starting;
        let package_name = service.package_name.clone();
        let run_token = service.run_token;
        let script_name = self.script_name.clone();
        let monorepo_root = self.monorepo_root.clone();

        match spawn_yarn_workspace(Path::new(&monorepo_root), &package_name, &script_name) {
            Ok(child) => {
                let pid = child.id();
                self.services[service_index].state = ServiceState::Running;
                self.attach_process(service_index, child);
                self.append_dev(
                    service_index as isize,
                    format!(
                        "已启动 (pid {pid}) · yarn workspace {package_name} run {script_name}"
                    ),
                );
            }
            Err(error) => {
                self.services[service_index].state = ServiceState::Crashed;
                let _ = self.event_tx.send(BgEvent::ProcessError {
                    service_index,
                    run_token,
                    message: error.to_string(),
                });
            }
        }
    }

    pub fn spawn_service_safely(&mut self, service_index: usize) {
        let Some(service) = self.services.get(service_index) else {
            return;
        };
        if service.state.is_active() {
            self.append_dev(service_index as isize, "已经在跑或正在处理，跳过");
            return;
        }
        self.spawn_service(service_index);
    }

    pub fn start_or_restart_service(&mut self, service_index: usize) {
        let Some(service) = self.services.get(service_index) else {
            return;
        };
        if matches!(
            service.state,
            ServiceState::Restarting | ServiceState::Stopping
        ) {
            self.append_dev(service_index as isize, "正在处理中，别催");
            return;
        }
        let was_running = service.state == ServiceState::Running && service.pid.is_some();
        let old_pid = service.pid;
        self.services[service_index].state = ServiceState::Restarting;

        if was_running {
            if let Some(process_id) = old_pid {
                self.append_dev(
                    service_index as isize,
                    format!("正在重启… 结束旧进程 (pid {process_id})"),
                );
                self.append_log(
                    service_index as isize,
                    "────────── restart ──────────".to_string(),
                    LogTone::Normal,
                );
                kill_process_tree(process_id);
                let _ = wait_for_process_gone(process_id, Duration::from_secs(8), Duration::from_millis(200));
            }
        } else {
            self.append_dev(service_index as isize, "正在启动…");
            self.append_log(
                service_index as isize,
                "────────── start ──────────".to_string(),
                LogTone::Normal,
            );
        }

        if self.shutting_down {
            self.services[service_index].state = ServiceState::Stopped;
            return;
        }
        self.spawn_service(service_index);
    }

    pub fn stop_service(&mut self, service_index: usize) {
        let Some(service) = self.services.get(service_index) else {
            return;
        };
        if matches!(
            service.state,
            ServiceState::Restarting | ServiceState::Stopping
        ) {
            self.append_dev(service_index as isize, "正在处理中，别催");
            return;
        }
        if service.state != ServiceState::Running || service.pid.is_none() {
            self.append_dev(service_index as isize, "当前没在跑，停不了");
            return;
        }
        let process_id = service.pid.unwrap();
        self.services[service_index].state = ServiceState::Stopping;
        self.append_dev(
            service_index as isize,
            format!("正在停止 (pid {process_id})…"),
        );
        self.append_log(
            service_index as isize,
            "────────── stop ──────────".to_string(),
            LogTone::Normal,
        );
        kill_process_tree(process_id);
        let _ = wait_for_process_gone(process_id, Duration::from_secs(8), Duration::from_millis(200));
        if self.services[service_index].state == ServiceState::Stopping {
            self.services[service_index].state = ServiceState::Stopped;
            self.services[service_index].pid = None;
            self.services[service_index].child = None;
        }
    }

    fn persist_selection(&mut self, announce: bool) {
        let names_to_save: Vec<String> = self
            .services
            .iter()
            .map(|service| service.package_name.clone())
            .filter(|name| self.selected_names.contains(name))
            .collect();
        if let Err(error) = save_last_selection(&self.selection_file_path, &names_to_save) {
            self.append_dev(-1, format!("保存勾选失败: {error}"));
            return;
        }
        if announce {
            self.append_dev(
                -1,
                format!("已保存 {} 个目标，下次打开会沿用", names_to_save.len()),
            );
        }
    }

    pub fn save_selection(&mut self) {
        self.persist_selection(true);
    }

    pub fn toggle_selected(&mut self, package_name: &str) {
        if self.selected_names.contains(package_name) {
            self.selected_names.remove(package_name);
        } else {
            self.selected_names.insert(package_name.to_string());
        }
    }

    pub fn start_all_selected(&mut self) {
        if self.booting || self.shutting_down {
            return;
        }
        let selected_indices: Vec<usize> = self
            .services
            .iter()
            .enumerate()
            .filter(|(_, service)| self.selected_names.contains(&service.package_name))
            .map(|(index, _)| index)
            .collect();
        if selected_indices.is_empty() {
            self.append_dev(-1, "一个都没勾，先 Space 勾几个再按 Enter");
            return;
        }
        self.persist_selection(false);
        let active_selected = selected_indices
            .iter()
            .filter(|&&index| self.services[index].state.is_active())
            .count();
        if active_selected == selected_indices.len() {
            self.append_dev(-1, "勾选的目标都在跑或正在起，不用重复启动");
            return;
        }
        self.booting = true;
        self.append_dev(
            -1,
            format!("并行启动 {} 个 workspace", selected_indices.len()),
        );
        for service_index in selected_indices {
            if self.shutting_down {
                break;
            }
            self.spawn_service_safely(service_index);
        }
        self.booting = false;
    }

    pub fn clear_logs(&mut self, service_index: isize) {
        if service_index < 0 {
            self.all_logs.clear();
            for service in &mut self.services {
                service.logs.clear();
            }
        } else if let Some(service) = self.services.get_mut(service_index as usize) {
            service.logs.clear();
        }
    }

    pub fn request_shutdown(&mut self) {
        if self.shutting_down {
            return;
        }
        self.shutting_down = true;

        let running: Vec<(usize, String, u32)> = self
            .services
            .iter()
            .enumerate()
            .filter_map(|(index, service)| {
                if service.state.is_active() {
                    service
                        .pid
                        .map(|process_id| (index, service.label.clone(), process_id))
                } else {
                    None
                }
            })
            .collect();

        if running.is_empty() {
            self.append_dev(-1, "本来就没在跑的东西，直接退");
            self.shutdown_progress = Some(ShutdownProgress {
                total: 0,
                done: 0,
                current_label: None,
                finished: true,
            });
            return;
        }

        let total = running.len();
        self.shutdown_progress = Some(ShutdownProgress {
            total,
            done: 0,
            current_label: Some(running[0].1.clone()),
            finished: false,
        });
        self.append_dev(-1, format!("开始关闭 {total} 个服务，一个一个关，全关完才退"));

        for (order, (service_index, _, _)) in running.iter().enumerate() {
            self.services[*service_index].state = ServiceState::Stopping;
            let _ = order;
        }

        let event_tx = self.event_tx.clone();
        let alive_flag = Arc::clone(&self.shutdown_thread_alive);
        if let Ok(mut alive) = alive_flag.lock() {
            *alive = true;
        }

        let running_for_thread = running;
        thread::spawn(move || {
            for (order, (service_index, label, process_id)) in running_for_thread.iter().enumerate() {
                let _ = event_tx.send(BgEvent::ShutdownProgress {
                    done: order,
                    current_label: Some(label.clone()),
                });
                let _ = event_tx.send(BgEvent::Log {
                    service_index: *service_index as isize,
                    text: format!(
                        "[dev] [{}/{total}] 正在关闭 {label} (pid {process_id})，等它退…",
                        order + 1
                    ),
                    tone: LogTone::Normal,
                });
                kill_process_tree(*process_id);
                let mut is_gone = wait_for_process_gone(
                    *process_id,
                    Duration::from_secs(15),
                    Duration::from_millis(200),
                );
                if !is_gone {
                    let _ = event_tx.send(BgEvent::Log {
                        service_index: *service_index as isize,
                        text: format!(
                            "⚠ [{}/{total}] {label} 还赖着不走，再硬清一次",
                            order + 1
                        ),
                        tone: LogTone::Warn,
                    });
                    kill_process_tree(*process_id);
                    is_gone = wait_for_process_gone(
                        *process_id,
                        Duration::from_secs(5),
                        Duration::from_millis(200),
                    );
                }
                let _ = event_tx.send(BgEvent::ForceStopped {
                    service_index: *service_index,
                    crashed: !is_gone,
                });
                let _ = event_tx.send(BgEvent::Log {
                    service_index: *service_index as isize,
                    text: if is_gone {
                        format!("[dev] [{}/{total}] {label} 已关闭", order + 1)
                    } else {
                        format!(
                            "[dev] [{}/{total}] {label} 没关掉，pid {process_id} 你手动看一下",
                            order + 1
                        )
                    },
                    tone: if is_gone {
                        LogTone::Normal
                    } else {
                        LogTone::Warn
                    },
                });
                let _ = event_tx.send(BgEvent::ShutdownProgress {
                    done: order + 1,
                    current_label: None,
                });
            }
            let _ = event_tx.send(BgEvent::Log {
                service_index: -1,
                text: format!("[dev] 全部 {total} 个都关干净了，主程序可以退了"),
                tone: LogTone::Normal,
            });
            let _ = event_tx.send(BgEvent::ShutdownFinished { total });
            if let Ok(mut alive) = alive_flag.lock() {
                *alive = false;
            }
        });
    }

    pub fn is_shutdown_finished(&self) -> bool {
        self.shutdown_progress
            .as_ref()
            .map(|progress| progress.finished)
            .unwrap_or(false)
    }
}
