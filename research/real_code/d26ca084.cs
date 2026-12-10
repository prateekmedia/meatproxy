public static bool IsWhiteSpace(string s)
{
    if (s == null)
    {
        throw new ArgumentNullException(nameof(s));
    }

    if (s.Length == 0)
    {
        return false;
    }

    for (int i = 0; i < s.Length; i++)
    {
        if (!char.IsWhiteSpace(s[i]))
        {
            return false;
        }
    }

    return true;
}
