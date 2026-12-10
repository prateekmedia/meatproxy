template <typename Float, FMT_ENABLE_IF(is_supported<Float>::value)>
FMT_CONSTEXPR bool assign(Float n) {
  // Assume float is in the format [sign][exponent][significand].
  const int num_float_significand_bits =
      detail::num_significand_bits<Float>();
  const uint64_t implicit_bit = 1ULL << num_float_significand_bits;
  const uint64_t significand_mask = implicit_bit - 1;
  constexpr bool is_double = sizeof(Float) == sizeof(uint64_t);
  auto u = bit_cast<conditional_t<is_double, uint64_t, uint32_t>>(n);
  f = u & significand_mask;
  const uint64_t exponent_mask = (~0ULL >> 1) & ~significand_mask;
  int biased_e =
      static_cast<int>((u & exponent_mask) >> num_float_significand_bits);
  // The predecessor is closer if n is a normalized power of 2 (f == 0) other
  // than the smallest normalized number (biased_e > 1).
  bool is_predecessor_closer = f == 0 && biased_e > 1;
  if (biased_e != 0)
    f += implicit_bit;
  else
    biased_e = 1;  // Subnormals use biased exponent 1 (min exponent).
  const int exponent_bias = std::numeric_limits<Float>::max_exponent - 1;
  e = biased_e - exponent_bias - num_float_significand_bits;
  return is_predecessor_closer;
}
