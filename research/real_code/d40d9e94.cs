private TypeMap FindClosedGenericTypeMapFor(TypePair typePair)
{
    if (!_hasOpenMaps || !typePair.IsConstructedGenericType)
    {
        return null;
    }
    return FindClosedGenericMap(typePair);
    TypeMap FindClosedGenericMap(TypePair typePair)
    {
        var genericTypePair = typePair.GetTypeDefinitionIfGeneric();
        var userMap =
            FindTypeMapFor(genericTypePair.SourceType, typePair.DestinationType) ??
            FindTypeMapFor(typePair.SourceType, genericTypePair.DestinationType) ??
            FindTypeMapFor(genericTypePair);
        ITypeMapConfiguration genericMapConfig;
        ProfileMap profile;
        TypeMap cachedMap;
        TypePair closedTypes;
        if (userMap != null && userMap.DestinationTypeOverride == null)
        {
            genericMapConfig = userMap.Profile.GetGenericMap(userMap.Types);
            profile = userMap.Profile;
            cachedMap = null;
            closedTypes = typePair;
        }
        else
        {
            var foundGenericMap = _resolvedMaps.TryGetValue(genericTypePair, out cachedMap) && cachedMap.Types.ContainsGenericParameters;
            if (!foundGenericMap)
            {
                return cachedMap;
            }
            genericMapConfig = cachedMap.Profile.GetGenericMap(cachedMap.Types);
            profile = cachedMap.Profile;
            closedTypes = cachedMap.Types.CloseGenericTypes(typePair);
        }
        if (genericMapConfig == null)
        {
            return null;
        }
        var typeMap = profile.CreateClosedGenericTypeMap(genericMapConfig, closedTypes, this);
        cachedMap?.CopyInheritedMapsTo(typeMap);
        return typeMap;
    }
}
