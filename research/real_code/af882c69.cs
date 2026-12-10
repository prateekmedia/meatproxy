private void ApplyIncludedMemberTypeMap(IncludedMember includedMember)
{
    var typeMap = includedMember.TypeMap;
    var includedMemberMaps = typeMap.PropertyMaps.
        Where(m => m.CanResolveValue && GetPropertyMap(m) == null)
        .Select(p => new PropertyMap(p, this, includedMember))
        .ToArray();
    var notOverridenPathMaps = NotOverridenPathMaps(typeMap);
    var appliedConstructorMap = ConstructorMap?.ApplyIncludedMember(includedMember);
    if (includedMemberMaps.Length == 0 && notOverridenPathMaps.Length == 0 && appliedConstructorMap is not true)
    {
        return;
    }
    foreach (var includedMemberMap in includedMemberMaps)
    {
        AddPropertyMap(includedMemberMap);
        foreach (var transformer in typeMap.ValueTransformers)
        {
            includedMemberMap.AddValueTransformation(transformer);
        }
    }
    ApplyIncludedMemberActions(includedMember, typeMap);
    foreach (var notOverridenPathMap in notOverridenPathMaps)
    {
        AddPathMap(new(notOverridenPathMap, this, includedMember) { CustomMapExpression = notOverridenPathMap.CustomMapExpression });
    }
    return;
    void ApplyIncludedMemberActions(IncludedMember includedMember, TypeMap typeMap)
    {
        if (typeMap._beforeMapActions != null)
        {
            _beforeMapActions ??= new();
            _beforeMapActions.UnionWith(typeMap._beforeMapActions.Select(includedMember.Chain));
        }
        if (typeMap._afterMapActions != null)
        {
            _afterMapActions ??= new();
            _afterMapActions.UnionWith(typeMap._afterMapActions.Select(includedMember.Chain));
        }
    }
}
