fn split_at(self, index: usize) -> (Self, Self) {
    debug_assert!(index <= self.len);

    // The left needs half of the items from the base producer, and the
    // other half will be our interspersed item.  If we're not leading with
    // a cloned item, then we need to round up the base number of items,
    // otherwise round down.
    let base_index = (index + !self.clone_first as usize) / 2;
    let (left_base, right_base) = self.base.split_at(base_index);

    let left = IntersperseProducer {
        base: left_base,
        item: self.item.clone(),
        len: index,
        clone_first: self.clone_first,
    };

    let right = IntersperseProducer {
        base: right_base,
        item: self.item,
        len: self.len - index,

        // If the index is odd, the right side toggles `clone_first`.
        clone_first: (index & 1 == 1) ^ self.clone_first,
    };

    (left, right)
}
