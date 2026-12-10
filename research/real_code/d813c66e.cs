protected override Expression VisitMethodCall(MethodCallExpression node)
{
    if (node == null)
        throw new ArgumentNullException(nameof(node));

    var target = Visit(node.Object);

    if (!IsSafe(target))
    {
        // insert null-check before invoking instance method
        return BeSafe(target, node, fallback => node.Update(fallback, node.Arguments));
    }

    var arguments = Visit(node.Arguments);

    if (IsExtensionMethod(node.Method) && !IsSafe(arguments[0]))
    {
        // insert null-check before invoking extension method
        return BeSafe(arguments[0], node.Update(null, arguments), fallback =>
        {
            var args = new Expression[arguments.Count];
            arguments.CopyTo(args, 0);
            args[0] = fallback;

            return node.Update(null, args);
        });
    }

    return node.Update(target, arguments);
}
