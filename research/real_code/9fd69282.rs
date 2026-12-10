fn extract_command(
    matches: &clap::ArgMatches,
    path_separator: Option<&str>,
    colored_output: bool,
) -> Result<Option<CommandTemplate>> {
    None.or_else(|| {
        matches.values_of("exec").map(|args| {
            Ok(CommandTemplate::new(
                args,
                path_separator.map(str::to_string),
            ))
        })
    })
    .or_else(|| {
        matches
            .values_of("exec-batch")
            .map(|args| CommandTemplate::new_batch(args, path_separator.map(str::to_string)))
    })
    .or_else(|| {
        if !matches.is_present("list-details") {
            return None;
        }

        let color = matches.value_of("color").unwrap_or("auto");
        let color_arg = format!("--color={}", color);

        let res = determine_ls_command(&color_arg, colored_output).map(|cmd| {
            CommandTemplate::new_batch(cmd, path_separator.map(str::to_string)).unwrap()
        });

        Some(res)
    })
    .transpose()
}
