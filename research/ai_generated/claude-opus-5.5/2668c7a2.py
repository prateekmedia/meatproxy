def iter_content(self, chunk_size=1, decode_unicode=False):
    if chunk_size is not None and not isinstance(chunk_size, int):
        raise TypeError(
            f"chunk_size must be an int or None, got {type(chunk_size).__name__}"
        )
    if isinstance(chunk_size, int) and chunk_size <= 0:
        raise ValueError("chunk_size must be a positive integer")

    if self._content_consumed and isinstance(self._content, bool):
        raise StreamConsumedError()

    def generate():
        if hasattr(self.raw, "stream"):
            try:
                yield from self.raw.stream(chunk_size, decode_content=True)
            except ProtocolError as exc:
                raise ChunkedEncodingError(exc) from exc
            except DecodeError as exc:
                raise ContentDecodingError(exc) from exc
            except ReadTimeoutError as exc:
                raise ConnectionError(exc) from exc
        else:
            while True:
                chunk = self.raw.read(chunk_size)
                if not chunk:
                    break
                yield chunk
        self._content_consumed = True

    if self._content_consumed:
        # Body already in memory: just slice it up.
        chunks = iter_slices(self._content, chunk_size)
    else:
        chunks = generate()

    if decode_unicode:
        chunks = stream_decode_response_unicode(chunks, self)

    return chunks