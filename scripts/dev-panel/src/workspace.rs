use std::collections::{HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

use anyhow::{anyhow, bail, Context, Result};
use serde_json::Value;

const DEFAULT_DIR_SCOPES: &[&str] = &["apps", "server"];

#[derive(Debug, Clone)]
pub struct Target {
    pub kind: String,
    pub package_name: String,
    pub label: String,
}

pub fn normalize_location(location_path: &str) -> String {
    location_path.replace('\\', "/")
}

pub fn matches_dir_scope(location_path: &str, scope_name: &str) -> bool {
    let normalized_location = normalize_location(location_path);
    let scope_prefix = normalize_location(scope_name).trim_end_matches('/').to_string();
    normalized_location == scope_prefix
        || normalized_location.starts_with(&format!("{scope_prefix}/"))
}

fn infer_kind(location_path: &str) -> &'static str {
    let normalized_path = normalize_location(location_path);
    if normalized_path.starts_with("server/") {
        "server"
    } else if normalized_path.starts_with("apps/") {
        "app"
    } else if normalized_path.starts_with("packages/") {
        "package"
    } else if normalized_path.starts_with("plugins/") {
        "plugin"
    } else {
        "workspace"
    }
}

#[derive(Debug, Clone)]
struct YarnWorkspace {
    name: String,
    location: String,
}

fn list_yarn_workspaces(monorepo_root: &Path) -> Result<Vec<YarnWorkspace>> {
    let output = if cfg!(windows) {
        Command::new("cmd.exe")
            .args(["/d", "/c", "yarn --silent workspaces info"])
            .current_dir(monorepo_root)
            .output()
            .context("执行 yarn workspaces info 失败")?
    } else {
        Command::new("yarn")
            .args(["--silent", "workspaces", "info"])
            .current_dir(monorepo_root)
            .output()
            .context("执行 yarn workspaces info 失败")?
    };

    if !output.status.success() {
        let error_text = String::from_utf8_lossy(&output.stderr);
        let stdout_text = String::from_utf8_lossy(&output.stdout);
        let detail = if !error_text.trim().is_empty() {
            error_text.trim()
        } else {
            stdout_text.trim()
        };
        bail!(
            "yarn workspaces info 失败 (exit={}){}",
            output.status.code().unwrap_or(1),
            if detail.is_empty() {
                String::new()
            } else {
                format!(": {detail}")
            }
        );
    }

    let output_text = String::from_utf8_lossy(&output.stdout);
    let Some(json_start) = output_text.find('{') else {
        return Ok(Vec::new());
    };
    let Some(json_end) = output_text.rfind('}') else {
        return Ok(Vec::new());
    };
    if json_end < json_start {
        return Ok(Vec::new());
    }

    let workspace_map: Value = serde_json::from_str(&output_text[json_start..=json_end])
        .unwrap_or(Value::Object(Default::default()));
    let Some(object_map) = workspace_map.as_object() else {
        return Ok(Vec::new());
    };

    let mut workspaces = Vec::new();
    for (name, workspace_info) in object_map {
        let Some(location) = workspace_info.get("location").and_then(Value::as_str) else {
            continue;
        };
        if location == "." {
            continue;
        }
        workspaces.push(YarnWorkspace {
            name: name.clone(),
            location: location.to_string(),
        });
    }
    Ok(workspaces)
}

fn package_has_script(monorepo_root: &Path, location: &str, script_name: &str) -> Result<bool> {
    let package_json_path = monorepo_root.join(location).join("package.json");
    if !package_json_path.exists() {
        return Ok(false);
    }
    let raw_text = fs::read_to_string(&package_json_path)
        .with_context(|| format!("读取 {} 失败", package_json_path.display()))?;
    let package_json: Value = serde_json::from_str(&raw_text)
        .with_context(|| format!("解析 {} 失败", package_json_path.display()))?;
    Ok(package_json
        .get("scripts")
        .and_then(|scripts| scripts.get(script_name))
        .and_then(Value::as_str)
        .is_some())
}

pub fn scan_workspace_targets(
    monorepo_root: &Path,
    dir_scopes: &[String],
    package_names: &[String],
    script_name: &str,
) -> Result<Vec<Target>> {
    let workspace_list = list_yarn_workspaces(monorepo_root)?;
    let workspace_by_name: HashMap<&str, &YarnWorkspace> = workspace_list
        .iter()
        .map(|workspace| (workspace.name.as_str(), workspace))
        .collect();

    let mut targets = Vec::new();
    let mut seen_names = HashSet::new();

    let push_target = |targets: &mut Vec<Target>,
                       seen_names: &mut HashSet<String>,
                       workspace: &YarnWorkspace|
     -> Result<()> {
        if workspace.name.is_empty() || seen_names.contains(&workspace.name) {
            return Ok(());
        }
        if !package_has_script(monorepo_root, &workspace.location, script_name)? {
            return Ok(());
        }
        let location_path = normalize_location(&workspace.location);
        seen_names.insert(workspace.name.clone());
        targets.push(Target {
            kind: infer_kind(&location_path).to_string(),
            package_name: workspace.name.clone(),
            label: location_path,
        });
        Ok(())
    };

    let effective_scopes: Vec<String> = if dir_scopes.is_empty() && package_names.is_empty() {
        DEFAULT_DIR_SCOPES.iter().map(|scope| (*scope).to_string()).collect()
    } else {
        dir_scopes.to_vec()
    };

    for workspace in &workspace_list {
        let location_path = normalize_location(&workspace.location);
        if location_path.contains("/internal/") {
            continue;
        }
        if !effective_scopes
            .iter()
            .any(|scope_name| matches_dir_scope(&workspace.location, scope_name))
        {
            continue;
        }
        push_target(&mut targets, &mut seen_names, workspace)?;
    }

    for package_name in package_names {
        let workspace = workspace_by_name
            .get(package_name.as_str())
            .ok_or_else(|| anyhow!("workspace not found: {package_name}"))?;
        let package_json_path = PathBuf::from(monorepo_root)
            .join(&workspace.location)
            .join("package.json");
        let package_json: Value = serde_json::from_str(
            &fs::read_to_string(&package_json_path)
                .with_context(|| format!("读取 {} 失败", package_json_path.display()))?,
        )?;
        if package_json
            .get("scripts")
            .and_then(|scripts| scripts.get(script_name))
            .and_then(Value::as_str)
            .is_none()
        {
            bail!("{package_name} has no \"{script_name}\" script");
        }
        push_target(&mut targets, &mut seen_names, workspace)?;
    }

    targets.sort_by(|left, right| left.label.cmp(&right.label));
    Ok(targets)
}

pub fn describe_start_command(target: &Target, script_name: &str) -> String {
    format!(
        "yarn workspace {} run {script_name}",
        target.package_name
    )
}
