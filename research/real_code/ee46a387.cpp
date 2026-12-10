FMT_CONSTEXPR text_style& and_assign(const text_style& rhs) {
  if (!set_foreground_color) {
    set_foreground_color = rhs.set_foreground_color;
    foreground_color = rhs.foreground_color;
  } else if (rhs.set_foreground_color) {
    if (!foreground_color.is_rgb || !rhs.foreground_color.is_rgb)
      FMT_THROW(format_error("can't AND a terminal color"));
    foreground_color.value.rgb_color &= rhs.foreground_color.value.rgb_color;
  }

  if (!set_background_color) {
    set_background_color = rhs.set_background_color;
    background_color = rhs.background_color;
  } else if (rhs.set_background_color) {
    if (!background_color.is_rgb || !rhs.background_color.is_rgb)
      FMT_THROW(format_error("can't AND a terminal color"));
    background_color.value.rgb_color &= rhs.background_color.value.rgb_color;
  }

  ems = static_cast<emphasis>(static_cast<uint8_t>(ems) &
                              static_cast<uint8_t>(rhs.ems));
  return *this;
}
