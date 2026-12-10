public TypeMap CreateClosedGenericTypeMap(ITypeMapConfiguration openMapConfig, TypePair closedTypes, IGlobalConfiguration configurationProvider)
{
    TypeMap closedMap;
    lock (configurationProvider)
    {
        closedMap = new TypeMap(closedTypes.SourceType, closedTypes.DestinationType, this);
    }
    openMapConfig.Configure(closedMap);
    Configure(closedMap, configurationProvider);
    if (closedMap.TypeConverterType != null)
    {
        var typeParams = (openMapConfig.SourceType.IsGenericTypeDefinition ? closedTypes.SourceType.GenericTypeArguments : Type.EmptyTypes)
            .Concat(openMapConfig.DestinationType.IsGenericTypeDefinition ? closedTypes.DestinationType.GenericTypeArguments : Type.EmptyTypes);
        var neededParameters = closedMap.TypeConverterType.GenericParametersCount();
        closedMap.TypeConverterType = closedMap.TypeConverterType.MakeGenericType(typeParams.Take(neededParameters).ToArray());
    }
    if (closedMap.DestinationTypeOverride is { IsGenericTypeDefinition: true })
    {
        var neededParameters = closedMap.DestinationTypeOverride.GenericParametersCount();
        closedMap.DestinationTypeOverride = closedMap.DestinationTypeOverride.MakeGenericType(closedTypes.DestinationType.GenericTypeArguments.Take(neededParameters).ToArray());
    }
    return closedMap;
}
