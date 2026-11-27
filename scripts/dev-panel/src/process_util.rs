use std::process::{Child, Command, Stdio};
use std::thread;
use std::time::{Duration, Instant};

pub fn build_child_env() -> Vec<(String, String)> {
    let mut env_pairs: Vec<(String, String)> = std::env::vars().collect();
    let set_or_default = |pairs: &mut Vec<(String, String)>, key: &str, default_value: &str| {
        if pairs.iter().any(|(existing_key, _)| existing_key == key) {
            return;
        }
        pairs.push((key.to_string(), default_value.to_string()));
    };
    let upsert = |pairs: &mut Vec<(String, String)>, key: &str, value: &str| {
        if let Some((_, existing)) = pairs.iter_mut().find(|(existing_key, _)| existing_key == key) {
            *existing = value.to_string();
        } else {
            pairs.push((key.to_string(), value.to_string()));
        }
    };
    upsert(&mut env_pairs, "PYTHONUTF8", "1");
    upsert(&mut env_pairs, "PYTHONIOENCODING", "utf-8");
    // 管道不是 TTY，多数工具会关色；强制保留 ANSI，交给面板着色
    env_pairs.retain(|(key, _)| key != "NO_COLOR");
    upsert(&mut env_pairs, "FORCE_COLOR", "1");
    set_or_default(&mut env_pairs, "LANG", "C.UTF-8");
    set_or_default(&mut env_pairs, "LC_ALL", "C.UTF-8");
    env_pairs
}

pub fn spawn_yarn_workspace(
    monorepo_root: &std::path::Path,
    package_name: &str,
    script_name: &str,
) -> std::io::Result<Child> {
    let env_pairs = build_child_env();
    let mut command = if cfg!(windows) {
        let mut cmd = Command::new("cmd.exe");
        cmd.args([
            "/d",
            "/c",
            "yarn",
            "workspace",
            package_name,
            "run",
            script_name,
        ]);
        cmd
    } else {
        let mut cmd = Command::new("yarn");
        cmd.args(["workspace", package_name, "run", script_name]);
        cmd
    };

    command
        .current_dir(monorepo_root)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .envs(env_pairs);

    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const CREATE_NO_WINDOW: u32 = 0x0800_0000;
        command.creation_flags(CREATE_NO_WINDOW);
    }

    command.spawn()
}

/// 用系统默认浏览器打开 URL（面板抢了鼠标后终端自己点不开）
pub fn open_url(url: &str) -> bool {
    if !(url.starts_with("http://") || url.starts_with("https://")) {
        return false;
    }
    #[cfg(windows)]
    {
        Command::new("cmd.exe")
            .args(["/c", "start", "", url])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .is_ok()
    }
    #[cfg(target_os = "macos")]
    {
        Command::new("open")
            .arg(url)
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .is_ok()
    }
    #[cfg(all(unix, not(target_os = "macos")))]
    {
        Command::new("xdg-open")
            .arg(url)
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .spawn()
            .is_ok()
    }
}

pub fn kill_process_tree(process_id: u32) -> bool {
    if cfg!(windows) {
        let status = Command::new("taskkill")
            .args(["/pid", &process_id.to_string(), "/T", "/F"])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status();
        matches!(status, Ok(exit) if exit.success())
    } else {
        // 先试进程组，不行再打单进程
        let group_ok = Command::new("kill")
            .args(["-TERM", &format!("-{process_id}")])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status()
            .map(|status| status.success())
            .unwrap_or(false);
        if group_ok {
            return true;
        }
        Command::new("kill")
            .args(["-TERM", &process_id.to_string()])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status()
            .map(|status| status.success())
            .unwrap_or(false)
    }
}

pub fn is_process_running(process_id: u32) -> bool {
    if process_id == 0 {
        return false;
    }
    if cfg!(windows) {
        let output = Command::new("tasklist")
            .args([
                "/FI",
                &format!("PID eq {process_id}"),
                "/NH",
                "/FO",
                "CSV",
            ])
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .output();
        match output {
            Ok(result) => {
                let text = String::from_utf8_lossy(&result.stdout);
                text.contains(&format!(",\"{process_id}\","))
            }
            Err(_) => false,
        }
    } else {
        Command::new("kill")
            .args(["-0", &process_id.to_string()])
            .stdin(Stdio::null())
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status()
            .map(|status| status.success())
            .unwrap_or(false)
    }
}

pub fn wait_for_process_gone(process_id: u32, timeout: Duration, poll: Duration) -> bool {
    let deadline = Instant::now() + timeout;
    while Instant::now() < deadline {
        if !is_process_running(process_id) {
            return true;
        }
        thread::sleep(poll);
    }
    !is_process_running(process_id)
}
