internal static bool TryParseDateTimeOffsetIso(StringReference text, out DateTimeOffset dt)
{
    DateTimeParser dateTimeParser = new DateTimeParser();
    if (!dateTimeParser.Parse(text.Chars, text.StartIndex, text.Length))
    {
        dt = default;
        return false;
    }

    DateTime d = CreateDateTime(dateTimeParser);

    TimeSpan offset;

    switch (dateTimeParser.Zone)
    {
        case ParserTimeZone.Utc:
            offset = new TimeSpan(0L);
            break;
        case ParserTimeZone.LocalWestOfUtc:
            offset = new TimeSpan(-dateTimeParser.ZoneHour, -dateTimeParser.ZoneMinute, 0);
            break;
        case ParserTimeZone.LocalEastOfUtc:
            offset = new TimeSpan(dateTimeParser.ZoneHour, dateTimeParser.ZoneMinute, 0);
            break;
        default:
            offset = TimeZoneInfo.Local.GetUtcOffset(d);
            break;
    }

    long ticks = d.Ticks - offset.Ticks;
    if (ticks < 0 || ticks > 3155378975999999999)
    {
        dt = default;
        return false;
    }

    dt = new DateTimeOffset(d, offset);
    return true;
}
