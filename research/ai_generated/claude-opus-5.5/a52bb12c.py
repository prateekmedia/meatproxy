def edit(
    text: t.Optional[t.AnyStr] = None,
    editor: t.Optional[str] = None,
    env: t.Optional[t.Mapping[str, str]] = None,
    require_save: bool = True,
    extension: str = ".txt",
    filename: t.Optional[str] = None,
) -> t.Optional[t.AnyStr]:


    def _detect_editor() -> str:
        for var in ("VISUAL", "EDITOR"):
            value = os.environ.get(var)
            if value:
                return value
        if sys.platform.startswith("win"):
            return "notepad"
        for candidate in ("sensible-editor", "vim", "nano", "vi"):
            if shutil.which(candidate):
                return candidate
        return "vi"

    def _run_editor(editor: str, path: str, env: t.Optional[t.Mapping[str, str]]) -> None:
        environ = dict(os.environ)
        if env:
            environ.update(env)

        try:
            argv = shlex.split(editor) + [path]
            result = subprocess.run(argv, env=environ)
        except OSError as exc:
            raise RuntimeError(f"{editor}: Editing failed: {exc}") from exc

        if result.returncode != 0:
            raise RuntimeError(f"{editor}: Editing failed")

    editor = editor or _detect_editor()

    if filename is not None:
        _run_editor(editor, filename, env)
        return None

    is_bytes = isinstance(text, bytes)
    if text is None:
        data = b""
    elif is_bytes:
        data = text
    else:
        content = text
        if content and not content.endswith("\n"):
            content += "\n"
        if sys.platform.startswith("win"):
            content = content.replace("\n", "\r\n")
        data = content.encode("utf-8-sig")

    fd, path = tempfile.mkstemp(prefix="editor-", suffix=extension or "")
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)

        # Back-date the file so a save within the same second is detected.
        stat = os.stat(path)
        os.utime(path, (stat.st_atime, stat.st_mtime - 2))
        before = os.path.getmtime(path)

        _run_editor(editor, path, env)

        if require_save and os.path.getmtime(path) == before:
            return None

        with open(path, "rb") as f:
            result = f.read()

        if is_bytes:
            return result
        return result.decode("utf-8-sig").replace("\r\n", "\n")
    finally:
        os.unlink(path)
