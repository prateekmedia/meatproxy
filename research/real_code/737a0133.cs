public virtual DateTimeOffset? ReadAsDateTimeOffset()
{
    JsonToken t = GetContentToken();

    switch (t)
    {
        case JsonToken.None:
        case JsonToken.Null:
        case JsonToken.EndArray:
            return null;
        case JsonToken.Date:
            if (Value is DateTime time)
            {
                SetToken(JsonToken.Date, new DateTimeOffset(time), false);
            }

            return (DateTimeOffset)Value!;
        case JsonToken.String:
            string? s = (string?)Value;
            return ReadDateTimeOffsetString(s);
        default:
            throw JsonReaderException.Create(this, "Error reading date. Unexpected token: {0}.".FormatWith(CultureInfo.InvariantCulture, t));
    }
}
