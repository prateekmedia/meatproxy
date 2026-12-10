public static IEnumerable<Tuple<int, int>> GetHashCollissions()
{
    var counts = new Dictionary<int, int>();
    foreach (var key in _queryCache.Keys)
    {
        if (!counts.TryGetValue(key.hashCode, out int count))
        {
            counts.Add(key.hashCode, 1);
        }
        else
        {
            counts[key.hashCode] = count + 1;
        }
    }
    return from pair in counts
           where pair.Value > 1
           select Tuple.Create(pair.Key, pair.Value);
}
