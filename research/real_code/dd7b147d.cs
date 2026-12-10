private void ApplyInheritedTypeMap(TypeMap inheritedTypeMap)
{
    if (inheritedTypeMap._propertyMaps != null)
    {
        ApplyInheritedPropertyMaps(inheritedTypeMap);
    }
    ApplyInheritedMapActions(inheritedTypeMap);
    if (inheritedTypeMap._sourceMemberConfigs != null)
    {
        ApplyInheritedSourceMembers(inheritedTypeMap);
    }
    var notOverridenPathMaps = NotOverridenPathMaps(inheritedTypeMap);
    foreach (var notOverridenPathMap in notOverridenPathMaps)
    {
        AddPathMap(notOverridenPathMap);
    }
    if (inheritedTypeMap._valueTransformerConfigs != null)
    {
        _valueTransformerConfigs ??= new();
        _valueTransformerConfigs.InsertRange(0, inheritedTypeMap._valueTransformerConfigs);
    }
    return;
    void ApplyInheritedPropertyMaps(TypeMap inheritedTypeMap)
    {
        foreach (var inheritedMappedProperty in inheritedTypeMap._propertyMaps.Values)
        {
            if (!inheritedMappedProperty.IsMapped)
            {
                continue;
            }
            var conventionPropertyMap = GetPropertyMap(inheritedMappedProperty);
            if (conventionPropertyMap != null)
            {
                conventionPropertyMap.ApplyInheritedPropertyMap(inheritedMappedProperty);
            }
            else
            {
                AddPropertyMap(new(inheritedMappedProperty, this));
            }
        }
    }
    void ApplyInheritedMapActions(TypeMap inheritedTypeMap)
    {
        if (inheritedTypeMap._beforeMapActions != null)
        {
            _beforeMapActions ??= new();
            _beforeMapActions.UnionWith(inheritedTypeMap._beforeMapActions);
        }
        if (inheritedTypeMap._afterMapActions != null)
        {
            _afterMapActions ??= new();
            _afterMapActions.UnionWith(inheritedTypeMap._afterMapActions);
        }
    }
    void ApplyInheritedSourceMembers(TypeMap inheritedTypeMap)
    {
        _sourceMemberConfigs ??= new();
        foreach (var inheritedSourceConfig in inheritedTypeMap._sourceMemberConfigs.Values)
        {
            _sourceMemberConfigs.TryAdd(inheritedSourceConfig.SourceMember, inheritedSourceConfig);
        }
    }
}
