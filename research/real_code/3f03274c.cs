private Expression TryPathMap(PathMap pathMap)
{
    var destination = ((MemberExpression) pathMap.DestinationExpression.ConvertReplaceParameters(_destination)).Expression;
    var createInnerObjects = CreateInnerObjects(destination);
    var setFinalValue = CreatePropertyMapFunc(pathMap, destination, pathMap.MemberPath.Last);
    var pathMapExpression = Block(createInnerObjects, setFinalValue);
    return TryMemberMap(pathMap, pathMapExpression);
    static Expression CreateInnerObjects(Expression destination)
    {
        return Block(destination.GetMemberExpressions().Select(NullCheck).Concat(new[] { ExpressionBuilder.Empty }));
        static Expression NullCheck(MemberExpression memberExpression)
        {
            var setter = GetSetter(memberExpression);
            var ifNull = setter == null
                ? Throw(Constant(new NullReferenceException($"{memberExpression} cannot be null because it's used by ForPath.")), memberExpression.Type)
                : (Expression)Assign(setter, ObjectFactory.GenerateConstructorExpression(memberExpression.Type));
            return memberExpression.IfNullElse(ifNull, Default(memberExpression.Type));
        }
        static Expression GetSetter(MemberExpression memberExpression) => memberExpression.Member switch
        {
            PropertyInfo { CanWrite: true } property => Property(memberExpression.Expression, property),
            FieldInfo { IsInitOnly: false } field => Field(memberExpression.Expression, field),
            _ => null,
        };
    }
}
