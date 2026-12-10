/// Converts a uniquely-owned `Vec`-backed buffer into the shared
/// representation, so it can be cheaply cloned and split.
///
/// # Safety
///
/// `self` must currently be in the `KIND_VEC` representation.
unsafe fn promote_to_shared(&mut self, ref_cnt: usize) {
    debug_assert_eq!(self.kind(), KIND_VEC);
    debug_assert!(ref_cnt == 1 || ref_cnt == 2);

    let original_capacity_repr =
        (self.data as usize & ORIGINAL_CAPACITY_MASK) >> ORIGINAL_CAPACITY_OFFSET;

    // In the vec representation the pointer may have been advanced; recover
    // the start of the original allocation before handing it to `Shared`.
    let off = (self.data as usize) >> VEC_POS_OFFSET;
    let vec = rebuild_vec(self.ptr.as_ptr(), self.len, self.cap, off);

    let shared = Box::new(Shared {
        vec,
        original_capacity_repr,
        ref_count: AtomicUsize::new(ref_cnt),
    });

    let shared = Box::into_raw(shared);

    // The low bit tagging relies on `Shared` being at least 2-byte aligned.
    debug_assert_eq!(shared as usize & KIND_MASK, KIND_ARC);

    self.data = shared;
}
