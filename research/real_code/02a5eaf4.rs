pub fn freeze(mut self) -> Bytes {
    if self.kind() == KIND_VEC {
        // Just re-use `Bytes` internal Vec vtable
        unsafe {
            let (off, _) = self.get_vec_pos();
            let vec = rebuild_vec(self.ptr.as_ptr(), self.len, self.cap, off);
            mem::forget(self);
            let mut b: Bytes = vec.into();
            b.advance(off);
            b
        }
    } else {
        debug_assert_eq!(self.kind(), KIND_ARC);

        let ptr = self.ptr.as_ptr();
        let len = self.len;
        let data = AtomicPtr::new(self.data as _);
        mem::forget(self);
        unsafe { Bytes::with_vtable(ptr, len, data, &SHARED_VTABLE) }
    }
}
