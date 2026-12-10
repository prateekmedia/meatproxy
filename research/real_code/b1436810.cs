public static IEnumerable<string> PossibleNames(string memberName, List<string> prefixes, List<string> postfixes)
{
    foreach (var prefix in prefixes)
    {
        if (!memberName.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
        {
            continue;
        }
        var withoutPrefix = memberName.Substring(prefix.Length);
        yield return withoutPrefix;
        foreach (var s in PostFixes(postfixes, withoutPrefix))
        {
            yield return s;
        }
    }
    foreach (var s in PostFixes(postfixes, memberName))
    {
        yield return s;
    }
}
