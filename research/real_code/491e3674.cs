private Expression BuildValueResolverFunc(MemberMap memberMap, Expression destValueExpr)
{
    var customSource = GetCustomSource(memberMap);
    var destinationPropertyType = memberMap.DestinationType;
    var valueResolverFunc = memberMap switch
    {
        { ValueConverterConfig: { } } => ToType(BuildConvertCall(memberMap, customSource, destValueExpr), destinationPropertyType),
        { ValueResolverConfig: { } } => BuildResolveCall(memberMap, customSource, destValueExpr),
        { CustomMapFunction: LambdaExpression function } => function.ConvertReplaceParameters(customSource, _destination, destValueExpr, ContextParameter),
        { CustomMapExpression: LambdaExpression mapFrom } => CustomMapExpression(mapFrom.ReplaceParameters(customSource), destinationPropertyType, destValueExpr),
        { SourceMembers: { Length: > 0 } } => memberMap.ChainSourceMembers(customSource, destinationPropertyType, destValueExpr),
        _ => destValueExpr
    };
    if (memberMap.NullSubstitute != null)
    {
        valueResolverFunc = memberMap.NullSubstitute(valueResolverFunc);
    }
    else if (!memberMap.AllowsNullDestinationValues())
    {
        var toCreate = memberMap.SourceType;
        if (!toCreate.IsAbstract && toCreate.IsClass && !toCreate.IsArray)
        {
            valueResolverFunc = Coalesce(valueResolverFunc, ToType(ObjectFactory.GenerateConstructorExpression(toCreate), valueResolverFunc.Type));
        }
    }
    return valueResolverFunc;
    static Expression CustomMapExpression(Expression mapFrom, Type destinationPropertyType, Expression destValueExpr)
    {
        var nullCheckedExpression = mapFrom.NullCheck(destinationPropertyType, destValueExpr);
        if (nullCheckedExpression != mapFrom)
        {
            return nullCheckedExpression;
        }
        var defaultExpression = Default(mapFrom.Type);
        return TryCatch(mapFrom, Catch(typeof(NullReferenceException), defaultExpression), Catch(typeof(ArgumentNullException), defaultExpression));
    }
}
