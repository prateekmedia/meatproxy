fn fill_multi_line_buffer_from_reader<R: io::Read, S: Sink>(
    &self,
    mut read_from: R,
) -> Result<(), S::Error> {
    assert!(self.config.multi_line);

    let mut buf = self.multi_line_buffer.borrow_mut();
    buf.clear();

    // If we don't have a heap limit, then we can defer to std's
    // read_to_end implementation...
    let heap_limit = match self.config.heap_limit {
        Some(heap_limit) => heap_limit,
        None => {
            read_from
                .read_to_end(&mut *buf)
                .map_err(S::Error::error_io)?;
            return Ok(());
        }
    };
    if heap_limit == 0 {
        return Err(S::Error::error_io(alloc_error(heap_limit)));
    }

    // ... otherwise we need to roll our own. This is likely quite a bit
    // slower than what is optimal, but we avoid worry about memory safety
    // until there's a compelling reason to speed this up.
    buf.resize(cmp::min(DEFAULT_BUFFER_CAPACITY, heap_limit), 0);
    let mut pos = 0;
    loop {
        let nread = match read_from.read(&mut buf[pos..]) {
            Ok(nread) => nread,
            Err(ref err) if err.kind() == io::ErrorKind::Interrupted => {
                continue;
            }
            Err(err) => return Err(S::Error::error_io(err)),
        };
        if nread == 0 {
            buf.resize(pos, 0);
            return Ok(());
        }

        pos += nread;
        if buf[pos..].is_empty() {
            let additional = heap_limit - buf.len();
            if additional == 0 {
                return Err(S::Error::error_io(alloc_error(heap_limit)));
            }
            let limit = buf.len() + additional;
            let doubled = 2 * buf.len();
            buf.resize(cmp::min(doubled, limit), 0);
        }
    }
}
