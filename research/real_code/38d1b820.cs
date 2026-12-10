public void Seal(IGlobalConfiguration configurationProvider, HashSet<TypeMap> typeMapsPath = null)
{
    if (_sealed)
    {
        return;
    }
    _sealed = true;
    if (_inheritedTypeMaps != null)
    {
        foreach (var inheritedTypeMap in _inheritedTypeMaps)
        {
            if (inheritedTypeMap._includedMembersTypeMaps != null)
            {
                _includedMembersTypeMaps ??= new();
                _includedMembersTypeMaps.UnionWith(inheritedTypeMap._includedMembersTypeMaps);
            }
        }
    }
    if (_includedMembersTypeMaps != null)
    {
        foreach (var includedMemberTypeMap in _includedMembersTypeMaps)
        {
            includedMemberTypeMap.TypeMap.Seal(configurationProvider, typeMapsPath);
            ApplyIncludedMemberTypeMap(includedMemberTypeMap);
        }
    }
    if (_inheritedTypeMaps != null)
    {
        foreach (var inheritedTypeMap in _inheritedTypeMaps)
        {
            ApplyInheritedTypeMap(inheritedTypeMap);
        }
    }
    if (!Projection)
    {
        if (HasMappingOrder())
        {
            _orderedPropertyMaps = PropertyMaps.OrderBy(map => map.MappingOrder).ToArray();
            _propertyMaps.Clear();
        }
        MapExpression = CreateMapperLambda(configurationProvider, typeMapsPath);
    }
    _features?.Seal(configurationProvider);
    SourceTypeDetails = null;
    DestinationTypeDetails = null;
    return;
    bool HasMappingOrder()
    {
        if (_propertyMaps == null)
        {
            return false;
        }
        foreach (var propertyMap in _propertyMaps.Values)
        {
            if (propertyMap.MappingOrder != null)
            {
                return true;
            }
        }
        return false;
    }
}
