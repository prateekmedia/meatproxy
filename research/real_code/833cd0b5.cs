private static CacheInfo GetCacheInfo(Identity identity, object exampleParameters, bool addToCache)
{
    if (!TryGetQueryCache(identity, out CacheInfo info))
    {
        if (GetMultiExec(exampleParameters) != null)
        {
            throw new InvalidOperationException("An enumerable sequence of parameters (arrays, lists, etc) is not allowed in this context");
        }
        info = new CacheInfo();
        if (identity.parametersType != null)
        {
            Action<IDbCommand, object> reader;
            if (exampleParameters is IDynamicParameters)
            {
                reader = (cmd, obj) => ((IDynamicParameters)obj).AddParameters(cmd, identity);
            }
            else if (exampleParameters is IEnumerable<KeyValuePair<string, object>>)
            {
                reader = (cmd, obj) =>
                {
                    IDynamicParameters mapped = new DynamicParameters(obj);
                    mapped.AddParameters(cmd, identity);
                };
            }
            else
            {
                var literals = GetLiteralTokens(identity.sql);
                reader = CreateParamInfoGenerator(identity, false, true, literals);
            }
            if ((identity.commandType == null || identity.commandType == CommandType.Text) && ShouldPassByPosition(identity.sql))
            {
                var tail = reader;
                reader = (cmd, obj) =>
                {
                    tail(cmd, obj);
                    PassByPosition(cmd);
                };
            }
            info.ParamReader = reader;
        }
        if (addToCache) SetQueryCache(identity, info);
    }
    return info;
}
