private static int GetNextSplitDynamic(int startIdx, string splitOn, IDataReader reader)
{
    if (startIdx == reader.FieldCount)
    {
        throw MultiMapException(reader, splitOn);
    }

    if (splitOn == "*")
    {
        return ++startIdx;
    }

    for (var i = startIdx + 1; i < reader.FieldCount; ++i)
    {
        if (string.Equals(splitOn, reader.GetName(i), StringComparison.OrdinalIgnoreCase))
        {
            return i;
        }
    }

    return reader.FieldCount;
}
