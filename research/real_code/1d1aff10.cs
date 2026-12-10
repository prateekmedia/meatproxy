internal static IList<LiteralToken> GetLiteralTokens(string sql)
{
    if (string.IsNullOrEmpty(sql)) return LiteralToken.None;
    if (!literalTokens.IsMatch(sql)) return LiteralToken.None;

    var matches = literalTokens.Matches(sql);
    var found = new HashSet<string>(StringComparer.Ordinal);
    List<LiteralToken> list = new List<LiteralToken>(matches.Count);
    foreach (Match match in matches)
    {
        string token = match.Value;
        if (found.Add(match.Value))
        {
            list.Add(new LiteralToken(token, match.Groups[1].Value));
        }
    }
    return list.Count == 0 ? LiteralToken.None : list;
}
