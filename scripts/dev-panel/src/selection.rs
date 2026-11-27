use std::fs;
use std::path::Path;

use serde::{Deserialize, Serialize};

#[derive(Debug, Serialize, Deserialize, Default)]
struct SelectionFile {
    #[serde(rename = "packageNames")]
    package_names: Vec<String>,
}

pub fn load_last_selection(selection_file_path: &Path) -> Vec<String> {
    let Ok(raw_text) = fs::read_to_string(selection_file_path) else {
        return Vec::new();
    };
    let Ok(selection_data) = serde_json::from_str::<SelectionFile>(&raw_text) else {
        return Vec::new();
    };
    selection_data
        .package_names
        .into_iter()
        .filter(|package_name| !package_name.is_empty())
        .collect()
}

pub fn save_last_selection(selection_file_path: &Path, selected_package_names: &[String]) -> anyhow::Result<()> {
    let payload = SelectionFile {
        package_names: selected_package_names.to_vec(),
    };
    let json_text = format!("{}\n", serde_json::to_string_pretty(&payload)?);
    fs::write(selection_file_path, json_text)?;
    Ok(())
}
