public static DbType? LookupDbType(Type type, string name, bool demand, out ITypeHandler handler)
{
    handler = null;
    var nullUnderlyingType = Nullable.GetUnderlyingType(type);
    if (nullUnderlyingType != null) type = nullUnderlyingType;
    if (type.IsEnum && !typeMap.ContainsKey(type))
    {
        type = Enum.GetUnderlyingType(type);
    }
    if (typeMap.TryGetValue(type, out var dbType))
    {
        return dbType;
    }
    if (type.FullName == LinqBinary)
    {
        return DbType.Binary;
    }
    if (typeHandlers.TryGetValue(type, out handler))
    {
        return DbType.Object;
    }
    if (typeof(IEnumerable).IsAssignableFrom(type))
    {
        // auto-detect things like IEnumerable<SqlDataRecord> as a family
        if (type.IsInterface && type.IsGenericType
            && type.GetGenericTypeDefinition() == typeof(IEnumerable<>)
            && typeof(IEnumerable<IDataRecord>).IsAssignableFrom(type))
        {
            var argTypes = type.GetGenericArguments();
            if (typeof(IDataRecord).IsAssignableFrom(argTypes[0]))
            {
                try
                {
                    handler = (ITypeHandler)Activator.CreateInstance(
                        typeof(SqlDataRecordHandler<>).MakeGenericType(argTypes));
                    AddTypeHandlerImpl(type, handler, true);
                    return DbType.Object;
                }
                catch
                {
                    handler = null;
                }
            }
        }
        return DynamicParameters.EnumerableMultiParameter;
    }

    switch (type.FullName)
    {
        case "Microsoft.SqlServer.Types.SqlGeography":
            AddTypeHandler(type, handler = new UdtTypeHandler("geography"));
            return DbType.Object;
        case "Microsoft.SqlServer.Types.SqlGeometry":
            AddTypeHandler(type, handler = new UdtTypeHandler("geometry"));
            return DbType.Object;
        case "Microsoft.SqlServer.Types.SqlHierarchyId":
            AddTypeHandler(type, handler = new UdtTypeHandler("hierarchyid"));
            return DbType.Object;
    }

    if (demand)
        throw new NotSupportedException($"The member {name} of type {type.FullName} cannot be used as a parameter value");
    return DbType.Object;
}
