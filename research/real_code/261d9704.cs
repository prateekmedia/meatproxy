private Expression CreateAssignmentFunc(Expression createDestination)
{
    var actions = new List<Expression> { createDestination };
    Expression typeMapExpression = null;
    if (_typeMap.MaxDepth > 0)
    {
        typeMapExpression = Constant(_typeMap);
        actions.Add(Call(ContextParameter, IncTypeDepthInfo, typeMapExpression));
    }
    foreach (var beforeMapAction in _typeMap.BeforeMapActions)
    {
        actions.Add(beforeMapAction.ReplaceParameters(Source, _destination, ContextParameter));
    }
    var isConstructorMapping = _typeMap.ConstructorMapping;
    foreach (var propertyMap in _typeMap.PropertyMaps)
    {
        if (propertyMap.CanResolveValue)
        {
            var property = TryPropertyMap(propertyMap);
            if (isConstructorMapping && _typeMap.ConstructorParameterMatches(propertyMap.DestinationName))
            {
                property = _initialDestination.IfNullElse(Default(property.Type), property);
            }
            actions.Add(property);
        }
    }
    foreach (var pathMap in _typeMap.PathMaps)
    {
        if (!pathMap.Ignored)
        {
            actions.Add(TryPathMap(pathMap));
        }
    }
    foreach (var afterMapAction in _typeMap.AfterMapActions)
    {
        actions.Add(afterMapAction.ReplaceParameters(Source, _destination, ContextParameter));
    }
    if (_typeMap.MaxDepth > 0)
    {
        actions.Add(Call(ContextParameter, DecTypeDepthInfo, typeMapExpression));
    }
    actions.Add(_destination);
    return Block(actions);
}
