public LambdaExpression CreateMapperLambda(HashSet<TypeMap> typeMapsPath)
{
    var parameters = new[] { Source, _initialDestination, ContextParameter };
    var customExpression = TypeConverter(parameters) ?? (_typeMap.CustomMapFunction ?? _typeMap.CustomMapExpression)?.ConvertReplaceParameters(parameters);
    if (customExpression != null)
    {
        return Lambda(customExpression, parameters);
    }
    _propertyMapVariables = new(capacity: 2);
    _propertyMapExpressions = new(capacity: 3);
    Clear(ref typeMapsPath);
    CheckForCycles(_configurationProvider, _typeMap, typeMapsPath);
    var variables = new List<ParameterExpression>();
    var statements = new List<Expression>();
    if (_typeMap.IncludedMembersTypeMaps.Count > 0)
    {
        variables.AddRange(_typeMap.IncludedMembersTypeMaps.Select(i => i.Variable));
        statements.AddRange(variables.Zip(_typeMap.IncludedMembersTypeMaps, (v, i) =>
            Assign(v, i.MemberExpression.ReplaceParameters(Source).NullCheck())));
    }
    var createDestinationFunc = CreateDestinationFunc();
    var assignmentFunc = CreateAssignmentFunc(createDestinationFunc);
    var mapperFunc = CreateMapperFunc(assignmentFunc);
    var checkContext = CheckContext(_typeMap);
    if (checkContext != null)
    {
        statements.Add(checkContext);
    }
    statements.Add(mapperFunc);
    variables.Add(_destination);
    return Lambda(Block(variables, statements), parameters);
    Expression TypeConverter(ParameterExpression[] parameters)
    {
        if (_typeMap.TypeConverterType == null)
        {
            return null;
        }
        var converterInterfaceType = typeof(ITypeConverter<,>).MakeGenericType(_typeMap.SourceType, DestinationType);
        var converter = ServiceLocator(_typeMap.TypeConverterType);
        return Call(ToType(converter, converterInterfaceType), "Convert", parameters);
    }
    static void Clear(ref HashSet<TypeMap> typeMapsPath)
    {
        if (typeMapsPath == null)
        {
            typeMapsPath = new HashSet<TypeMap>();
        }
        else
        {
            typeMapsPath.Clear();
        }
    }
}
