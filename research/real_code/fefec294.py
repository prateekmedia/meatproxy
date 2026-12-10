def iter_raw(self, chunk_size: int = None) -> typing.Iterator[bytes]:
    """
    A byte-iterator over the raw response content.
    """
    if self.is_stream_consumed:
        raise StreamConsumed()
    if self.is_closed:
        raise StreamClosed()
    if not isinstance(self.stream, SyncByteStream):
        raise RuntimeError("Attempted to call a sync iterator on an async stream.")

    self.is_stream_consumed = True
    self._num_bytes_downloaded = 0
    chunker = ByteChunker(chunk_size=chunk_size)

    with request_context(request=self._request):
        for raw_stream_bytes in self.stream:
            self._num_bytes_downloaded += len(raw_stream_bytes)
            for chunk in chunker.decode(raw_stream_bytes):
                yield chunk

    for chunk in chunker.flush():
        yield chunk

    self.close()
