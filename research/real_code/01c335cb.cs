private static Func<IDataReader, object>[] GenerateDeserializers(Identity identity, string splitOn, IDataReader reader)
{
    var deserializers = new List<Func<IDataReader, object>>();
    var splits = splitOn.Split(',').Select(s => s.Trim()).ToArray();
    bool isMultiSplit = splits.Length > 1;

    int typeCount = identity.TypeCount;
    if (identity.GetType(0) == typeof(object))
    {
        // we go left to right for dynamic multi-mapping so that the madness of TestMultiMappingVariations
        // is supported
        bool first = true;
        int currentPos = 0;
        int splitIdx = 0;
        string currentSplit = splits[splitIdx];

        for (int i = 0; i < typeCount; i++)
        {
            Type type = identity.GetType(i);
            if (type == typeof(DontMap))
            {
                break;
            }

            int splitPoint = GetNextSplitDynamic(currentPos, currentSplit, reader);
            if (isMultiSplit && splitIdx < splits.Length - 1)
            {
                currentSplit = splits[++splitIdx];
            }
            deserializers.Add(GetDeserializer(type, reader, currentPos, splitPoint - currentPos, !first));
            currentPos = splitPoint;
            first = false;
        }
    }
    else
    {
        // in this we go right to left through the data reader in order to cope with properties that are
        // named the same as a subsequent primary key that we split on
        int currentPos = reader.FieldCount;
        int splitIdx = splits.Length - 1;
        var currentSplit = splits[splitIdx];
        for (var typeIdx = typeCount - 1; typeIdx >= 0; --typeIdx)
        {
            var type = identity.GetType(typeIdx);
            if (type == typeof(DontMap))
            {
                continue;
            }

            int splitPoint = 0;
            if (typeIdx > 0)
            {
                splitPoint = GetNextSplit(currentPos, currentSplit, reader);
                if (isMultiSplit && splitIdx > 0)
                {
                    currentSplit = splits[--splitIdx];
                }
            }

            deserializers.Add(GetDeserializer(type, reader, splitPoint, currentPos - splitPoint, typeIdx > 0));
            currentPos = splitPoint;
        }

        deserializers.Reverse();
    }

    return deserializers.ToArray();
}
