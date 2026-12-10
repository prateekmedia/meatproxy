/// Returns a slice of self for the provided range.
///
/// This increments the reference count of the underlying memory and returns
/// a new `Bytes` handle viewing the given range. This is `O(1)`.
///
/// # Panics
///
/// Panics unless `begin <= end` and `end <= self.len()`.
pub fn slice(&self, range: impl RangeBounds<usize>) -> Bytes {
    let len = self.len();

    let begin = match range.start_bound() {
        Bound::Included(&n) => n,
        Bound::Excluded(&n) => n.checked_add(1).expect("out of range"),
        Bound::Unbounded => 0,
    };

    let end = match range.end_bound() {
        Bound::Included(&n) => n.checked_add(1).expect("out of range"),
        Bound::Excluded(&n) => n,
        Bound::Unbounded => len,
    };

    assert!(
        begin <= end,
        "range start must not be greater than end: {:?} <= {:?}",
        begin,
        end,
    );
    assert!(
        end <= len,
        "range end out of bounds: {:?} <= {:?}",
        end,
        len,
    );

    if begin == end {
        return Bytes::new();
    }

    let mut ret = self.clone();
    ret.len = end - begin;
    // SAFETY: `begin < end <= len`, so the offset stays inside the original allocation.
    ret.ptr = unsafe { ret.ptr.add(begin) };
    ret
}
