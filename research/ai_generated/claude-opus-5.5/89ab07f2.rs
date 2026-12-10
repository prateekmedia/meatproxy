fn extract_search_paths(
    matches: &clap::ArgMatches,
    current_directory: &Path,
) -> Result<Vec<PathBuf>> {
    let positional = matches.get_many::<PathBuf>("path").into_iter().flatten();
    let flagged = matches
        .get_many::<PathBuf>("search-path")
        .into_iter()
        .flatten();

    let mut paths = Vec::new();
    for path in positional.chain(flagged) {
        if !path.is_dir() {
            return Err(anyhow!(
                "Search path '{}' is not a directory.",
                path.display()
            ));
        }
        paths.push(path.clone());
    }

    if paths.is_empty() {
        if !current_directory.is_dir() {
            return Err(anyhow!(
                "Could not retrieve current directory (has it been deleted?)."
            ));
        }
        paths.push(current_directory.to_path_buf());
    }

    if matches.get_flag("absolute-path") {
        paths = paths
            .into_iter()
            .map(|path| {
                path.canonicalize().map_err(|err| {
                    anyhow!("Unable to resolve '{}': {}", path.display(), err)
                })
            })
            .collect::<Result<_>>()?;
    }

    Ok(paths)
}
