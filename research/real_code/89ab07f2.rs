fn extract_search_paths(
    matches: &clap::ArgMatches,
    current_directory: &Path,
) -> Result<Vec<PathBuf>> {
    let mut search_paths = matches
        .values_of_os("path")
        .or_else(|| matches.values_of_os("search-path"))
        .map_or_else(
            || vec![current_directory.to_path_buf()],
            |paths| {
                paths
                    .filter_map(|path| {
                        let path_buffer = PathBuf::from(path);
                        if filesystem::is_existing_directory(&path_buffer) {
                            Some(path_buffer)
                        } else {
                            print_error(format!(
                                "Search path '{}' is not a directory.",
                                path_buffer.to_string_lossy()
                            ));
                            None
                        }
                    })
                    .collect()
            },
        );
    if search_paths.is_empty() {
        return Err(anyhow!("No valid search paths given."));
    }
    if matches.is_present("absolute-path") {
        update_to_absolute_paths(&mut search_paths);
    }
    Ok(search_paths)
}
