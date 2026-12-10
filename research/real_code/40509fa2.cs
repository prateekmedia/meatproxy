public static Expression MapExpression(this IGlobalConfiguration configurationProvider, ProfileMap profileMap, TypePair typePair, Expression sourceParameter,
    MemberMap propertyMap = null, Expression destinationParameter = null)
{
    destinationParameter ??= Default(typePair.DestinationType);
    var typeMap = configurationProvider.ResolveTypeMap(typePair);
    Expression mapExpression = null;
    bool hasTypeConverter;
    if (typeMap != null)
    {
        hasTypeConverter = typeMap.HasTypeConverter;
        if (!typeMap.HasDerivedTypesToInclude)
        {
            typeMap.Seal(configurationProvider);
            mapExpression = typeMap.MapExpression?.ConvertReplaceParameters(sourceParameter, destinationParameter);
        }
    }
    else
    {
        hasTypeConverter = false;
        var mapper = configurationProvider.FindMapper(typePair);
        mapExpression = mapper?.MapExpression(configurationProvider, profileMap, propertyMap, sourceParameter, destinationParameter);
    }
    mapExpression ??= ContextMap(typePair, sourceParameter, destinationParameter, propertyMap);
    if (!hasTypeConverter)
    {
        mapExpression = NullCheckSource(profileMap, sourceParameter, destinationParameter, mapExpression, propertyMap);
    }
    return ToType(mapExpression, typePair.DestinationType);
}
