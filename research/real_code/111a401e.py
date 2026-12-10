def sourcelines(self) -> t.List[str]:
    """The sourcecode of the file as list of strings."""
    # get sourcecode from loader or file
    source = None
    if self.loader is not None:
        try:
            if hasattr(self.loader, "get_source"):
                source = self.loader.get_source(self.module)
            elif hasattr(self.loader, "get_source_by_code"):
                source = self.loader.get_source_by_code(self.code)
        except Exception:
            # we munch the exception so that we don't cause troubles
            # if the loader is broken.
            pass

    if source is None:
        try:
            with open(self.filename, mode="rb") as f:
                source = f.read()
        except OSError:
            return []

    # already str?  return right away
    if isinstance(source, str):
        return source.splitlines()

    charset = "utf-8"
    if source.startswith(codecs.BOM_UTF8):
        source = source[3:]
    else:
        for idx, match in enumerate(_line_re.finditer(source)):
            coding_match = _coding_re.search(match.group())
            if coding_match is not None:
                charset = coding_match.group(1).decode("utf-8")
                break
            if idx > 1:
                break

    # on broken cookies we fall back to utf-8 too
    charset = _to_str(charset)
    try:
        codecs.lookup(charset)
    except LookupError:
        charset = "utf-8"

    return source.decode(charset, "replace").splitlines()
