private TypeMap GetTypeMap(TypePair initialTypes)
{
    var typeMap = FindClosedGenericTypeMapFor(initialTypes);
    if (typeMap != null)
    {
        return typeMap;
    }
    var allSourceTypes = GetTypeInheritance(initialTypes.SourceType);
    var allDestinationTypes = GetTypeInheritance(initialTypes.DestinationType);
    foreach (var destinationType in allDestinationTypes)
    {
        foreach (var sourceType in allSourceTypes)
        {
            if (sourceType == initialTypes.SourceType && destinationType == initialTypes.DestinationType)
            {
                continue;
            }
            var types = new TypePair(sourceType, destinationType);
            if (_resolvedMaps.TryGetValue(types, out typeMap))
            {
                return typeMap;
            }
            typeMap = FindClosedGenericTypeMapFor(types);
            if (typeMap != null)
            {
                return typeMap;
            }
        }
    }
    return null;
}
