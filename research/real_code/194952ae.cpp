FMT_CONSTEXPR parse_range do_parse(basic_format_parse_context<Char>& ctx) {
  auto begin = ctx.begin(), end = ctx.end();
  if (begin == end || *begin == '}') return {begin, begin};
  spec_handler handler{*this, ctx, format_str};
  begin = detail::parse_align(begin, end, handler);
  if (begin == end) return {begin, begin};
  begin = detail::parse_width(begin, end, handler);
  if (begin == end) return {begin, begin};
  if (*begin == '.') {
    if (std::is_floating_point<Rep>::value)
      begin = detail::parse_precision(begin, end, handler);
    else
      handler.on_error("precision not allowed for this argument type");
  }
  if (begin != end && *begin == 'L') {
    ++begin;
    localized = true;
  }
  end = detail::parse_chrono_format(begin, end,
                                    detail::chrono_format_checker());
  return {begin, end};
}
