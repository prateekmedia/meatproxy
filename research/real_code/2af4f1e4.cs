public bool ApplyIncludedMember(IncludedMember includedMember)
{
    var typeMap = includedMember.TypeMap;
    if (CanResolve || typeMap.ConstructorMap == null)
    {
        return false;
    }
    bool canResolve = false;
    foreach (var includedParam in typeMap.ConstructorMap._ctorParams.Values)
    {
        if (!includedParam.CanResolveValue)
        {
            continue;
        }
        var name = includedParam.DestinationName;
        if (_ctorParams.TryGetValue(name, out var existingParam) && existingParam.CanResolveValue)
        {
            continue;
        }
        canResolve = true;
        _canResolve = null;
        _ctorParams[name] = new ConstructorParameterMap(includedParam, includedMember);
    }
    return canResolve;
}
