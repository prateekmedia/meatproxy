/// Creates a consumer over the spare capacity being collected into, runs
/// `scope_fn` with it, and then commits the written elements to the vector.
///
/// # Panics
///
/// Panics if the consumer did not write exactly the reserved number of
/// elements.
fn with_consumer<F>(mut self, scope_fn: F)
where
    F: FnOnce(CollectConsumer<'_, T>) -> CollectResult<'_, T>,
{
    let start = self.vec.len();
    self.vec.reserve(self.len);

    // SAFETY: `reserve` guaranteed at least `self.len` spare slots past `start`.
    let target = unsafe {
        let spare = self.vec.as_mut_ptr().add(start);
        std::slice::from_raw_parts_mut(spare as *mut std::mem::MaybeUninit<T>, self.len)
    };

    let result = scope_fn(CollectConsumer::new(target));

    let actual_writes = result.len();
    assert!(
        actual_writes == self.len,
        "expected {} total writes, but got {}",
        self.len,
        actual_writes,
    );

    // The elements are now owned by the vector, so the result must not drop them.
    result.release_ownership();

    let new_len = start + self.len;
    // SAFETY: every slot in `start..new_len` was initialized by the consumer.
    unsafe {
        self.vec.set_len(new_len);
    }
}
