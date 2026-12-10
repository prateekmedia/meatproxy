fn ensure_capacity(&mut self) -> Result<(), io::Error> {
    if !self.free_buffer().is_empty() {
        return Ok(());
    }
    // `len` is used for computing the next allocation size. The capacity
    // is permitted to start at `0`, so we make sure it's at least `1`.
    let len = cmp::max(1, self.buf.len());
    let additional = match self.config.buffer_alloc {
        BufferAllocation::Eager => len * 2,
        BufferAllocation::Error(limit) => {
            let used = self.buf.len() - self.config.capacity;
            let n = cmp::min(len * 2, limit - used);
            if n == 0 {
                return Err(alloc_error(self.config.capacity + limit));
            }
            n
        }
    };
    assert!(additional > 0);
    let newlen = self.buf.len() + additional;
    self.buf.resize(newlen, 0);
    assert!(!self.free_buffer().is_empty());
    Ok(())
}
