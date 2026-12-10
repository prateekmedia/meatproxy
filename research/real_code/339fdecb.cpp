FMT_CONSTEXPR ansi_color_escape(emphasis em) FMT_NOEXCEPT {
  uint8_t em_codes[num_emphases] = {};
  if (has_emphasis(em, emphasis::bold)) em_codes[0] = 1;
  if (has_emphasis(em, emphasis::faint)) em_codes[1] = 2;
  if (has_emphasis(em, emphasis::italic)) em_codes[2] = 3;
  if (has_emphasis(em, emphasis::underline)) em_codes[3] = 4;
  if (has_emphasis(em, emphasis::blink)) em_codes[4] = 5;
  if (has_emphasis(em, emphasis::reverse)) em_codes[5] = 7;
  if (has_emphasis(em, emphasis::conceal)) em_codes[6] = 8;
  if (has_emphasis(em, emphasis::strikethrough)) em_codes[7] = 9;

  size_t index = 0;
  for (size_t i = 0; i < num_emphases; ++i) {
    if (!em_codes[i]) continue;
    buffer[index++] = static_cast<Char>('\x1b');
    buffer[index++] = static_cast<Char>('[');
    buffer[index++] = static_cast<Char>('0' + em_codes[i]);
    buffer[index++] = static_cast<Char>('m');
  }
  buffer[index++] = static_cast<Char>(0);
}
