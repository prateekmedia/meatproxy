/// Rejoins `other` onto the end of `self` without copying, if the two
/// halves are adjacent views into the same shared allocation.
///
/// Returns `other` back unchanged if they cannot be joined in place.
fn try_unsplit(&mut self, other: BytesMut) -> Result<(), BytesMut> {
    if other.capacity() == 0 {
        return Ok(());
    }

    if self.is_empty() {
        // Nothing to preserve on our side; just take over the other buffer.
        *self = other;
        return Ok(());
    }

    let end_of_self = unsafe { self.ptr.as_ptr().add(self.len) };
    let both_shared = self.kind() == KIND_ARC && other.kind() == KIND_ARC;
    let same_allocation = self.data == other.data;
    let contiguous = end_of_self == other.ptr.as_ptr();

    if both_shared && same_allocation && contiguous {
        // `other` was split off from right after us; reclaim its range.
        self.len += other.len;
        self.cap += other.cap;
        // Dropping `other` releases its reference to the shared buffer.
        drop(other);
        Ok(())
    } else {
        Err(other)
    }
}
