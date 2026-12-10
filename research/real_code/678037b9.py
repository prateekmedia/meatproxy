def render_summary(self, include_title: bool = True) -> str:
    """Render the traceback for the interactive console."""
    title = ""
    classes = ["traceback"]
    if not self.frames:
        classes.append("noframe-traceback")
        frames = []
    else:
        library_frames = sum(frame.is_library for frame in self.frames)
        mark_lib = 0 < library_frames < len(self.frames)
        frames = [group.render(mark_lib=mark_lib) for group in self.groups]

    if include_title:
        if self.is_syntax_error:
            title = "Syntax Error"
        else:
            title = "Traceback <em>(most recent call last)</em>:"

    if self.is_syntax_error:
        description = f"<pre class=syntaxerror>{escape(self.exception)}</pre>"
    else:
        description = f"<blockquote>{escape(self.exception)}</blockquote>"

    return SUMMARY_HTML % {
        "classes": " ".join(classes),
        "title": f"<h3>{title if title else ''}</h3>",
        "frames": "\n".join(frames),
        "description": description,
    }
