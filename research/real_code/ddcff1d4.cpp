auto write_range_entry(OutputIt out, basic_string_view<Char> str) -> OutputIt {
  *out++ = '"';
  auto begin = str.begin(), end = str.end();
  do {
    auto escape = find_escape(begin, end);
    out = copy_str<Char>(begin, escape.begin, out);
    begin = escape.end;
    if (!begin) break;
    auto c = static_cast<Char>(escape.cp);
    switch (escape.cp) {
    case '\n':
      *out++ = '\\';
      c = 'n';
      break;
    case '\r':
      *out++ = '\\';
      c = 'r';
      break;
    case '\t':
      *out++ = '\\';
      c = 't';
      break;
    case '"':
      FMT_FALLTHROUGH;
    case '\\':
      *out++ = '\\';
      break;
    default:
      if (is_utf8()) {
        if (escape.cp < 0x100) {
          out = format_to(out, "\\x{:02x}", escape.cp);
          continue;
        }
        if (escape.cp < 0x10000) {
          out = format_to(out, "\\u{:04x}", escape.cp);
          continue;
        }
        if (escape.cp < 0x110000) {
          out = format_to(out, "\\U{:08x}", escape.cp);
          continue;
        }
      }
      for (Char escape_char : basic_string_view<Char>(
               escape.begin, to_unsigned(escape.end - escape.begin))) {
        out = format_to(
            out, "\\x{:02x}",
            static_cast<typename std::make_unsigned<Char>::type>(escape_char));
      }
      continue;
    }
    *out++ = c;
  } while (begin != end);
  *out++ = '"';
  return out;
}
