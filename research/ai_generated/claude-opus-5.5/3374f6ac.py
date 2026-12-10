def peek_filelike_length(stream: typing.Any) -> typing.Optional[int]:
    if stream is None:
        return None

    try:
        return os.fstat(stream.fileno()).st_size
    except (AttributeError, OSError, io.UnsupportedOperation):
        pass

    try:
        position = stream.tell()
    except (AttributeError, OSError, io.UnsupportedOperation):
        return None

    try:
        end = stream.seek(0, os.SEEK_END)
    except (AttributeError, OSError, io.UnsupportedOperation):
        return None
    finally:
        try:
            stream.seek(position)
        except (AttributeError, OSError, io.UnsupportedOperation):
            pass

    return end