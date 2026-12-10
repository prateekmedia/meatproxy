FMT_CONSTEXPR20 void move(basic_memory_buffer& other) {
  alloc_ = std::move(other.alloc_);
  T* data = other.data();
  size_t size = other.size(), capacity = other.capacity();
  if (data == other.store_) {
    this->set(store_, capacity);
    if (detail::is_constant_evaluated()) {
      detail::copy_str<T>(other.store_, other.store_ + size,
                          detail::make_checked(store_, capacity));
    } else {
      std::uninitialized_copy(other.store_, other.store_ + size,
                              detail::make_checked(store_, capacity));
    }
  } else {
    this->set(data, capacity);
    // Set pointer to the inline array so that delete is not called
    // when deallocating.
    other.set(other.store_, 0);
  }
  this->resize(size);
}
