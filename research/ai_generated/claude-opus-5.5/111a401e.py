def sourcelines(self) -> t.List[str]:


    def _decode_source(raw: bytes) -> str:
        if raw.startswith(codecs.BOM_UTF8):
            return raw[len(codecs.BOM_UTF8) :].decode("utf-8", "replace")

        # PEP 263: the encoding declaration may appear on either of the first two lines.
        charset = "utf-8"
        for line in raw.splitlines()[:2]:
            match = re.compile(rb"coding[:=]\s*([-\w.]+)").search(line)
            if match is not None:
                charset = match.group(1).decode("ascii", "replace")
                break

        try:
            codecs.lookup(charset)
        except LookupError:
            charset = "utf-8"

        return raw.decode(charset, "replace")

    source = None

    loader = self.globals.get("__loader__") or self.locals.get("__loader__")
    if loader is not None and hasattr(loader, "get_source"):
        try:
            source = loader.get_source(self.module)
        except (ImportError, OSError, SyntaxError):
            source = None

    if source is None:
        try:
            with open(self.filename, mode="rb") as f:
                raw = f.read()
        except OSError:
            return []
        source = _decode_source(raw)

    if isinstance(source, bytes):
        source = _decode_source(source)

    return source.splitlines()
