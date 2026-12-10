private void MapDestinationCtorToSource(TypeMap typeMap)
{
    var sourceMembers = new List<MemberInfo>();
    foreach (var destCtor in typeMap.DestinationConstructors)
    {
        var constructor = destCtor.Constructor;
        var ctorMap = new ConstructorMap(constructor, typeMap);
        bool canMapResolve = true;
        foreach (var parameter in destCtor.Parameters)
        {
            sourceMembers.Clear();
            var canResolve = typeMap.Profile.MapDestinationPropertyToSource(typeMap.SourceTypeDetails, constructor.DeclaringType, parameter.ParameterType, parameter.Name, sourceMembers, IsReverseMap);
            if (!canResolve)
            {
                if (parameter.IsOptional || IsConfigured(parameter))
                {
                    canResolve = true;
                }
                else
                {
                    canMapResolve = false;
                }
            }
            ctorMap.AddParameter(parameter, sourceMembers, canResolve);
        }
        typeMap.ConstructorMap = ctorMap;
        if (canMapResolve)
        {
            ctorMap.CanResolve = true;
            break;
        }
    }
    return;
    bool IsConfigured(ParameterInfo parameter) => _ctorParamConfigurations?.Any(c => c.CtorParamName == parameter.Name) is true;
}
