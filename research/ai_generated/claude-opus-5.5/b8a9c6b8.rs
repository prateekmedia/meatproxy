/// Executes a command, either streaming its output directly or buffering it
/// so output from parallel invocations doesn't interleave.
pub fn execute_command(
    mut cmd: Command,
    out_perm: &Mutex<()>,
    enable_output_buffering: bool,
) -> ExitCode {
    let result = if enable_output_buffering {
        cmd.output().map(|output| {
            // Hold the lock only while writing, never while the child runs.
            let _guard = out_perm.lock().unwrap_or_else(|poisoned| poisoned.into_inner());

            let stdout = io::stdout();
            let stderr = io::stderr();
            // Ignore write errors (e.g. a closed pipe) like most CLI tools.
            let _ = stdout.lock().write_all(&output.stdout);
            let _ = stderr.lock().write_all(&output.stderr);

            output.status
        })
    } else {
        cmd.spawn().and_then(|mut child| child.wait())
    };

    match result {
        Ok(status) if status.success() => ExitCode::Success,
        Ok(_) => ExitCode::GeneralError,
        Err(err) if err.kind() == io::ErrorKind::NotFound => {
            print_error(format!(
                "Command not found: {:?}",
                cmd.get_program()
            ));
            ExitCode::GeneralError
        }
        Err(err) => {
            print_error(format!("Problem while executing command: {}", err));
            ExitCode::GeneralError
        }
    }
}
