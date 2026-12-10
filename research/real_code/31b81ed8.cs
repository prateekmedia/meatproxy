public static void SetTypeMap(Type type, ITypeMap map)
{
    if (type == null)
        throw new ArgumentNullException(nameof(type));

    if (map == null || map is DefaultTypeMap)
    {
        lock (_typeMaps)
        {
            _typeMaps.Remove(type);
        }
    }
    else
    {
        lock (_typeMaps)
        {
            _typeMaps[type] = map;
        }
    }

    PurgeQueryCacheByType(type);
}
