pub fn split_off(&mut self, at: usize) -> Bytes {
    assert!(
        at <= self.len(),
        "split_off out of bounds: {:?} <= {:?}",
        at,
        self.len(),
    );

    if at == self.len() {
        return Bytes::new();
    }

    if at == 0 {
        return mem::replace(self, Bytes::new());
    }

    let mut ret = self.clone();

    self.len = at;

    unsafe { ret.inc_start(at) };

    ret
}
