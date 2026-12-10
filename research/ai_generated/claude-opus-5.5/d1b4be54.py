def _pipepager(generator: t.Iterable[str], cmd: str, color: t.Optional[bool]) -> None:
    def _strip_ansi(value: str) -> str:
        return re.sub(r"\033\[[;?0-9]*[a-zA-Z]", "", value)

    argv = shlex.split(cmd)
    if not argv:
        raise ValueError("pager command must not be empty")

    env = dict(os.environ)

    # `less` only passes raw escape codes through if -R / -r is set.
    if os.path.basename(argv[0]) == "less":
        less_flags = f"{env.get('LESS', '')}{' '.join(argv[1:])}"
        if not less_flags:
            env["LESS"] = "-R"
            color = True
        elif "r" in less_flags or "R" in less_flags:
            color = True

    encoding = getattr(sys.stdout, "encoding", None) or "utf-8"

    proc = subprocess.Popen(argv, stdin=subprocess.PIPE, env=env)
    assert proc.stdin is not None
    stdin = proc.stdin

    try:
        for chunk in generator or ():
            if not color:
                chunk = _strip_ansi(chunk)
            stdin.write(chunk.encode(encoding, "replace"))
    except (OSError, KeyboardInterrupt):
        # The user quit the pager early; that's not an error.
        pass
    else:
        try:
            stdin.close()
        except OSError:
            pass

    # Keep waiting through Ctrl-C so the pager can restore the terminal.
    while True:
        try:
            proc.wait()
        except KeyboardInterrupt:
            continue
        break
