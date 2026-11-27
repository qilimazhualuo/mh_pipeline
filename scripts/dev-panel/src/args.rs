use std::collections::HashSet;

#[derive(Debug, Clone)]
pub struct CliArgs {
    pub dir_scopes: Vec<String>,
    pub package_names: Vec<String>,
    pub script_name: String,
    pub flags: HashSet<String>,
}

impl CliArgs {
    pub fn parse(argv: impl IntoIterator<Item = String>) -> Self {
        let mut dir_scopes = Vec::new();
        let mut package_names = Vec::new();
        let mut script_name = "dev".to_string();
        let mut flags = HashSet::new();
        let mut args = argv.into_iter().peekable();

        while let Some(arg_text) = args.next() {
            if arg_text == "--script" {
                script_name = args.next().unwrap_or_else(|| "dev".to_string());
                continue;
            }
            if let Some(value) = arg_text.strip_prefix("--script=") {
                script_name = if value.is_empty() {
                    "dev".to_string()
                } else {
                    value.to_string()
                };
                continue;
            }
            if arg_text == "--names" {
                let name_list = args.next().unwrap_or_default();
                package_names.extend(
                    name_list
                        .split(',')
                        .map(str::trim)
                        .filter(|name| !name.is_empty())
                        .map(str::to_string),
                );
                continue;
            }
            if let Some(value) = arg_text.strip_prefix("--names=") {
                package_names.extend(
                    value
                        .split(',')
                        .map(str::trim)
                        .filter(|name| !name.is_empty())
                        .map(str::to_string),
                );
                continue;
            }
            if arg_text.starts_with("--") {
                flags.insert(arg_text);
                continue;
            }
            dir_scopes.push(arg_text);
        }

        Self {
            dir_scopes,
            package_names,
            script_name,
            flags,
        }
    }

    pub fn has_flag(&self, flag: &str) -> bool {
        self.flags.contains(flag)
    }
}
