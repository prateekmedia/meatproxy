internal static bool TryParseDateTimeOffset(StringReference s, string? dateFormatString, CultureInfo culture, out DateTimeOffset dt)
{
    if (s.Length > 0)
    {
        int i = s.StartIndex;
        if (s[i] == '/')
        {
            if (s.Length >= 9 && s.StartsWith("/Date(") && s.EndsWith(")/"))
            {
                if (TryParseDateTimeOffsetMicrosoft(s, out dt))
                {
                    return true;
                }
            }
        }
        else if (s.Length >= 19 && s.Length <= 40 && char.IsDigit(s[i]) && s[i + 10] == 'T')
        {
            if (TryParseDateTimeOffsetIso(s, out dt))
            {
                return true;
            }
        }

        if (!StringUtils.IsNullOrEmpty(dateFormatString))
        {
            if (TryParseDateTimeOffsetExact(s.ToString(), dateFormatString, culture, out dt))
            {
                return true;
            }
        }
    }

    dt = default;
    return false;
}
