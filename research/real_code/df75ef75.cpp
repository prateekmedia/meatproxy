template <class Duration> void write_fractional_seconds(Duration d) {
  constexpr auto num_fractional_digits =
      count_fractional_digits(Duration::period::num, Duration::period::den);

  using subsecond_precision = std::chrono::duration<
      typename std::common_type<typename Duration::rep,
                                std::chrono::seconds::rep>::type,
      std::ratio<1, detail::pow10(num_fractional_digits)>>;
  if (std::ratio_less<typename subsecond_precision::period,
                      std::chrono::seconds::period>::value) {
    *out++ = '.';
    // Don't convert long double to integer seconds to avoid overflow.
    using sec = conditional_t<
        std::is_same<typename Duration::rep, long double>::value,
        std::chrono::duration<long double>, std::chrono::seconds>;
    auto fractional = detail::abs(d) - std::chrono::duration_cast<sec>(d);
    const auto subseconds =
        std::chrono::treat_as_floating_point<
            typename subsecond_precision::rep>::value
            ? fractional.count()
            : std::chrono::duration_cast<subsecond_precision>(fractional)
                  .count();
    uint32_or_64_or_128_t<long long> n =
        to_unsigned(to_nonnegative_int(subseconds, max_value<long long>()));
    int num_digits = detail::count_digits(n);
    if (num_fractional_digits > num_digits)
      out = std::fill_n(out, num_fractional_digits - num_digits, '0');
    out = format_decimal<char_type>(out, n, num_digits).end;
  }
}
