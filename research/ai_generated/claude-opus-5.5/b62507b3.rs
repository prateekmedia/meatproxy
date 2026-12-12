fn split_at(self, index: usize) -> (Self, Self) {
    assert!(
        index <= self.slice.len(),
        "split index {} out of bounds for length {}",
        index,
        self.slice.len(),
    );

    let (left, right) = self.slice.split_at(index);
    (
        Self { slice: left, ..self },
        Self { slice: right, ..self },
    )
}
