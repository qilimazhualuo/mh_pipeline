mod args;
mod process_util;
mod runtime;
mod selection;
mod ui;
mod workspace;

use std::io::{self, stdout};
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant};

use anyhow::{bail, Context, Result};
use crossterm::event::{DisableMouseCapture, EnableMouseCapture};
use crossterm::execute;
use crossterm::terminal::{
    disable_raw_mode, enable_raw_mode, EnterAlternateScreen, LeaveAlternateScreen,
};
use ratatui::backend::CrosstermBackend;
use ratatui::Terminal;

use args::CliArgs;
use runtime::Runtime;
use ui::{poll_event, App};
use workspace::{describe_start_command, scan_workspace_targets};

fn is_monorepo_root(path: &Path) -> bool {
    let package_json_path = path.join("package.json");
    let Ok(package_text) = std::fs::read_to_string(package_json_path) else {
        return false;
    };
    package_text.contains("\"workspaces\"")
}

fn root_from_panel_package_dir(panel_dir: &Path) -> Option<PathBuf> {
    let has_panel_markers = panel_dir.join("Cargo.toml").is_file()
        && (panel_dir.join("start.mjs").is_file() || panel_dir.join("package.json").is_file());
    if !has_panel_markers {
        return None;
    }
    let candidate_root = panel_dir.join("../..");
    let candidate_root = candidate_root
        .canonicalize()
        .unwrap_or(candidate_root);
    if is_monorepo_root(&candidate_root) {
        Some(candidate_root)
    } else {
        None
    }
}

fn root_from_exe_layout(exe_path: &Path) -> Option<PathBuf> {
    // .../scripts/dev-panel/target/release/dev-panel[.exe]
    let release_dir = exe_path.parent()?;
    let target_dir = release_dir.parent()?;
    let panel_dir = target_dir.parent()?;
    root_from_panel_package_dir(panel_dir)
}

fn walk_find_monorepo_root(start_dir: &Path) -> Option<PathBuf> {
    let mut current_dir = start_dir.to_path_buf();
    loop {
        if is_monorepo_root(&current_dir) {
            return Some(current_dir);
        }
        if !current_dir.pop() {
            return None;
        }
    }
}

/// 运行时定位 monorepo 根：优先 exe / cwd 旁的 scripts/dev-panel，禁止写死编译期路径。
fn monorepo_root() -> PathBuf {
    if let Ok(exe_path) = std::env::current_exe() {
        if let Some(root) = root_from_exe_layout(&exe_path) {
            return root;
        }
        if let Some(exe_dir) = exe_path.parent() {
            if let Some(root) = walk_find_monorepo_root(exe_dir) {
                return root;
            }
        }
    }
    if let Ok(current_dir) = std::env::current_dir() {
        if let Some(root) = root_from_panel_package_dir(&current_dir) {
            return root;
        }
        if let Some(root) = walk_find_monorepo_root(&current_dir) {
            return root;
        }
    }
    // cargo run 开发兜底
    PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("../..")
        .canonicalize()
        .unwrap_or_else(|_| PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../.."))
}

fn main() {
    if let Err(error) = run() {
        eprintln!("{error:#}");
        std::process::exit(1);
    }
}

fn run() -> Result<()> {
    let cli = CliArgs::parse(std::env::args().skip(1));
    let root = monorepo_root();
    let targets = scan_workspace_targets(
        &root,
        &cli.dir_scopes,
        &cli.package_names,
        &cli.script_name,
    )
    .context("扫描 workspace 失败")?;

    if targets.is_empty() {
        bail!(
            "没有可启动目标（script=\"{}\"），检查 apps / server 的 package.json",
            cli.script_name
        );
    }

    let list_only = cli.has_flag("--list") || !atty_stdin();
    if list_only {
        for target in &targets {
            println!(
                "{:<8} {:<28} {}",
                target.kind,
                target.package_name,
                describe_start_command(target, &cli.script_name)
            );
        }
        return Ok(());
    }

    let use_alt_screen = !cli.has_flag("--no-alt");
    let auto_start = cli.has_flag("--auto");

    let runtime = Runtime::new(root, targets, cli.script_name.clone());
    let mut app = App::new(runtime);
    if auto_start {
        app.runtime.start_all_selected();
    }

    let mut terminal = setup_terminal(use_alt_screen)?;
    let result = run_loop(&mut terminal, &mut app);
    restore_terminal(use_alt_screen)?;
    result
}

fn atty_stdin() -> bool {
    crossterm::tty::IsTty::is_tty(&io::stdin())
}

fn setup_terminal(use_alt_screen: bool) -> Result<Terminal<CrosstermBackend<io::Stdout>>> {
    enable_raw_mode().context("enable_raw_mode")?;
    let mut out = stdout();
    if use_alt_screen {
        execute!(out, EnterAlternateScreen, EnableMouseCapture)?;
    } else {
        execute!(out, EnableMouseCapture)?;
    }
    let backend = CrosstermBackend::new(out);
    Terminal::new(backend).context("创建 Terminal")
}

fn restore_terminal(use_alt_screen: bool) -> Result<()> {
    let mut out = stdout();
    if use_alt_screen {
        execute!(out, DisableMouseCapture, LeaveAlternateScreen)?;
    } else {
        execute!(out, DisableMouseCapture)?;
    }
    disable_raw_mode()?;
    Ok(())
}

fn run_loop(
    terminal: &mut Terminal<CrosstermBackend<io::Stdout>>,
    app: &mut App,
) -> Result<()> {
    let tick_rate = Duration::from_millis(80);
    let mut last_tick = Instant::now();
    let mut finished_at: Option<Instant> = None;

    loop {
        terminal.draw(|frame| app.draw(frame))?;
        app.tick();

        if app.runtime.is_shutdown_finished() {
            if finished_at.is_none() {
                finished_at = Some(Instant::now());
            }
            if finished_at
                .map(|stamp| stamp.elapsed() >= Duration::from_millis(400))
                .unwrap_or(false)
            {
                break;
            }
        }

        if app.should_quit() && app.runtime.is_shutdown_finished() {
            if finished_at
                .map(|stamp| stamp.elapsed() >= Duration::from_millis(400))
                .unwrap_or(true)
            {
                break;
            }
        }

        let timeout = tick_rate
            .checked_sub(last_tick.elapsed())
            .unwrap_or(Duration::from_millis(0));
        if let Some(event) = poll_event(timeout.as_millis() as u64)? {
            app.handle_event(event);
        }

        if last_tick.elapsed() >= tick_rate {
            last_tick = Instant::now();
        }
    }

    Ok(())
}
