pub fn generate_and_execute_batch<I>(&self, paths: I, buffer_output: bool) -> ExitCode
where
    I: Iterator<Item = PathBuf>,
{
    let mut cmd = Command::new(self.args[0].generate("", None));
    cmd.stdin(Stdio::inherit());
    cmd.stdout(Stdio::inherit());
    cmd.stderr(Stdio::inherit());

    let mut paths: Vec<_> = paths.collect();
    let mut has_path = false;

    for arg in &self.args[1..] {
        if arg.has_tokens() {
            paths.sort();

            // A single `Tokens` is expected
            // So we can directly consume the iterator once and for all
            for path in &mut paths {
                cmd.arg(arg.generate(path, self.path_separator.as_deref()));
                has_path = true;
            }
        } else {
            cmd.arg(arg.generate("", None));
        }
    }

    if has_path {
        execute_command(cmd, &Mutex::new(()), buffer_output)
    } else {
        ExitCode::Success
    }
}
