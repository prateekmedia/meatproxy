public static Stack<Member> GetChain(this Expression expression)
{
    var stack = new Stack<Member>();
    while (expression != null)
    {
        var member = expression switch
        {
            MemberExpression { Expression: Expression target, Member: MemberInfo propertyOrField } =>
                new Member(expression, propertyOrField, target),
            MethodCallExpression { Method: var instanceMethod, Object: Expression target } =>
                new Member(expression, instanceMethod, target),
            MethodCallExpression { Method: var extensionMethod, Arguments: { Count: > 0 } arguments } when extensionMethod.Has<ExtensionAttribute>() =>
                new Member(expression, extensionMethod, arguments[0]),
            _ => default
        };
        if (member.Expression == null)
        {
            break;
        }
        stack.Push(member);
        expression = member.Target;
    }
    return stack;
}
