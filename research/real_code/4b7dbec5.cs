public static Expression NullCheck(this Expression expression, Type destinationType = null, Expression defaultValue = null)
{
    var chain = expression.GetChain();
    if (chain.Count == 0 || chain.Peek().Target is not ParameterExpression parameter)
    {
        return expression;
    }
    var returnType = (destinationType != null && destinationType != expression.Type && Nullable.GetUnderlyingType(destinationType) == expression.Type) ? 
        destinationType : expression.Type;
    var defaultReturn = defaultValue?.Type == returnType ? defaultValue : Default(returnType);
    ParameterExpression[] variables = null;
    var name = parameter.Name;
    int index = 0;
    var nullCheckedExpression = NullCheck(parameter);
    return variables == null ? nullCheckedExpression : Block(variables, nullCheckedExpression);
    Expression NullCheck(ParameterExpression variable)
    {
        var member = chain.Pop();
        if (chain.Count == 0)
        {
            return variable.IfNullElse(defaultReturn, UpdateTarget(expression, variable));
        }
        variables ??= new ParameterExpression[chain.Count];
        name += member.MemberInfo.Name;
        var newVariable = Variable(member.Expression.Type, name);
        variables[index++] = newVariable;
        var assignment = Assign(newVariable, UpdateTarget(member.Expression, variable));
        return variable.IfNullElse(defaultReturn, Block(assignment, NullCheck(newVariable)));
    }
    static Expression UpdateTarget(Expression sourceExpression, Expression newTarget) =>
        sourceExpression switch
        {
            MemberExpression memberExpression => memberExpression.Update(newTarget),
            MethodCallExpression { Method: { IsStatic: true }, Arguments: var args } methodCall when args[0] != newTarget =>
                methodCall.Update(null, new[] { newTarget }.Concat(args.Skip(1))),
            MethodCallExpression { Method: { IsStatic: false } } methodCall => methodCall.Update(newTarget, methodCall.Arguments),
            _ => sourceExpression,
        };
}
