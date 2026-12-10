fn new(min: usize, max: usize, len: usize) -> LengthSplitter {
    let mut splitter = LengthSplitter {
        inner: Splitter::new(),
        min: cmp::max(min, 1),
    };

    // Divide the given length by the max working length to get the minimum
    // number of splits we need to get under that max.  This rounds down,
    // but the splitter actually gives `next_power_of_two()` pieces anyway.
    // e.g. len 12345 / max 100 = 123 min_splits -> 128 pieces.
    let min_splits = len / cmp::max(max, 1);

    // Only update the value if it's not splitting enough already.
    if min_splits > splitter.inner.splits {
        splitter.inner.splits = min_splits;
    }

    splitter
}
