std::string get_token_string() const
{
    // escape control characters
    std::string result;
    for (const auto c : token_string)
    {
        if (static_cast<unsigned char>(c) <= '\x1F')
        {
            // escape control characters
            std::array<char, 9> cs{{}};
            static_cast<void>((std::snprintf)(cs.data(), cs.size(), "<U+%.4X>", static_cast<unsigned char>(c))); // NOLINT(cppcoreguidelines-pro-type-vararg,hicpp-vararg)
            result += cs.data();
        }
        else
        {
            // add character as is
            result.push_back(static_cast<std::string::value_type>(c));
        }
    }

    return result;
}
