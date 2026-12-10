void write_number_with_ubjson_prefix(const NumberType n,
                                     const bool add_prefix)
{
    if (n <= static_cast<std::uint64_t>((std::numeric_limits<std::int8_t>::max)()))
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('i'));  // int8
        }
        write_number(static_cast<std::uint8_t>(n));
    }
    else if (n <= (std::numeric_limits<std::uint8_t>::max)())
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('U'));  // uint8
        }
        write_number(static_cast<std::uint8_t>(n));
    }
    else if (n <= static_cast<std::uint64_t>((std::numeric_limits<std::int16_t>::max)()))
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('I'));  // int16
        }
        write_number(static_cast<std::int16_t>(n));
    }
    else if (n <= static_cast<std::uint64_t>((std::numeric_limits<std::int32_t>::max)()))
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('l'));  // int32
        }
        write_number(static_cast<std::int32_t>(n));
    }
    else if (n <= static_cast<std::uint64_t>((std::numeric_limits<std::int64_t>::max)()))
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('L'));  // int64
        }
        write_number(static_cast<std::int64_t>(n));
    }
    else
    {
        if (add_prefix)
        {
            oa->write_character(to_char_type('H'));  // high-precision number
        }

        const auto number = BasicJsonType(n).dump();
        write_number_with_ubjson_prefix(number.size(), true);
        for (std::size_t i = 0; i < number.size(); ++i)
        {
            oa->write_character(to_char_type(static_cast<std::uint8_t>(number[i])));
        }
    }
}
