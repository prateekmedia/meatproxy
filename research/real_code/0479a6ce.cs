private static void PassByPosition(IDbCommand cmd)
{
    if (cmd.Parameters.Count == 0) return;

    Dictionary<string, IDbDataParameter> parameters = new Dictionary<string, IDbDataParameter>(StringComparer.Ordinal);

    foreach (IDbDataParameter param in cmd.Parameters)
    {
        if (!string.IsNullOrEmpty(param.ParameterName)) parameters[param.ParameterName] = param;
    }
    HashSet<string> consumed = new HashSet<string>(StringComparer.Ordinal);
    bool firstMatch = true;
    int index = 0; // use this to spoof names; in most pseudo-positional cases, the name is ignored, however:
                   // for "snowflake", the name needs to be incremental i.e. "1", "2", "3"
    cmd.CommandText = pseudoPositional.Replace(cmd.CommandText, match =>
    {
        string key = match.Groups[1].Value;
        if (!consumed.Add(key))
        {
            throw new InvalidOperationException("When passing parameters by position, each parameter can only be referenced once");
        }
        else if (parameters.TryGetValue(key, out IDbDataParameter param))
        {
            if (firstMatch)
            {
                firstMatch = false;
                cmd.Parameters.Clear(); // only clear if we are pretty positive that we've found this pattern successfully
            }
            // if found, return the anonymous token "?"
            if (Settings.UseIncrementalPseudoPositionalParameterNames)
            {
                param.ParameterName = (++index).ToString();
            }
            cmd.Parameters.Add(param);
            parameters.Remove(key);
            consumed.Add(key);
            return "?";
        }
        else
        {
            // otherwise, leave alone for simple debugging
            return match.Value;
        }
    });
}
