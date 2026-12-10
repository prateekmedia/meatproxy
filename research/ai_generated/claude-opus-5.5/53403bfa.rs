/// Writes every item from `iter` into the next uninitialized slots of the
/// target slice.
///
/// # Panics
///
/// Panics if the iterator yields more items than there is room for.
fn consume_iter<I>(mut self, iter: I) -> Self
where
    I: IntoIterator<Item = T>,
{
    for item in iter {
        assert!(
            self.initialized_len < self.total_len,
            "too many values pushed to consumer"
        );

        // SAFETY: the slot is inside the target slice and not yet initialized.
        unsafe {
            self.start.0.add(self.initialized_len).write(item);
        }
        self.initialized_len += 1;
    }

    self
}
