fn with_consumer<F>(mut self, scope_fn: F)
where
    F: FnOnce(CollectConsumer<'_, T>) -> CollectResult<'_, T>,
{
    let slice = Self::reserve_get_tail_slice(&mut self.vec, self.len);
    let result = scope_fn(CollectConsumer::new(slice));

    // The CollectResult represents a contiguous part of the
    // slice, that has been written to.
    // On unwind here, the CollectResult will be dropped.
    // If some producers on the way did not produce enough elements,
    // partial CollectResults may have been dropped without
    // being reduced to the final result, and we will see
    // that as the length coming up short.
    //
    // Here, we assert that `slice` is fully initialized. This is
    // checked by the following assert, which verifies if a
    // complete CollectResult was produced; if the length is
    // correct, it is necessarily covering the target slice.
    // Since we know that the consumer cannot have escaped from
    // `drive` (by parametricity, essentially), we know that any
    // stores that will happen, have happened. Unless some code is buggy,
    // that means we should have seen `len` total writes.
    let actual_writes = result.len();
    assert!(
        actual_writes == self.len,
        "expected {} total writes, but got {}",
        self.len,
        actual_writes
    );

    // Release the result's mutable borrow and "proxy ownership"
    // of the elements, before the vector takes it over.
    result.release_ownership();

    let new_len = self.vec.len() + self.len;

    unsafe {
        self.vec.set_len(new_len);
    }
}
