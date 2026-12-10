/// Copies bytes from `self` into `dst`, advancing the cursor by `dst.len()`.
///
/// # Panics
///
/// Panics if `self.remaining() < dst.len()`.
fn copy_to_slice(&mut self, dst: &mut [u8]) {
    assert!(
        self.remaining() >= dst.len(),
        "buffer too short: remaining = {}, needed = {}",
        self.remaining(),
        dst.len(),
    );

    let mut written = 0;
    while written < dst.len() {
        let src = self.chunk();
        let count = usize::min(src.len(), dst.len() - written);

        dst[written..written + count].copy_from_slice(&src[..count]);

        written += count;
        self.advance(count);
    }
}
