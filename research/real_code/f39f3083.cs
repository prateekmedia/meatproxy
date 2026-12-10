public virtual string? ReadAsString()
{
    JsonToken t = GetContentToken();

    switch (t)
    {
        case JsonToken.None:
        case JsonToken.Null:
        case JsonToken.EndArray:
            return null;
        case JsonToken.String:
            return (string?)Value;
    }

    if (JsonTokenUtils.IsPrimitiveToken(t))
    {
        object? v = Value;
        if (v != null)
        {
            string s;
            if (v is IFormattable formattable)
            {
                s = formattable.ToString(null, Culture);
            }
            else
            {
                s = v is Uri uri ? uri.OriginalString : v.ToString();
            }

            SetToken(JsonToken.String, s, false);
            return s;
        }
    }

    throw JsonReaderException.Create(this, "Error reading string. Unexpected token: {0}.".FormatWith(CultureInfo.InvariantCulture, t));
}
