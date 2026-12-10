private Expression VisitOrderBy(MethodCallExpression node)
{
    var query = node.Arguments[0];
    var orderByExpr = node.Arguments[1];

    var newQuery = Visit(query);
    var newOrderByExpr = Visit(orderByExpr);
    var newObject = Visit(node.Object);



    var genericMethod = node.Method.GetGenericMethodDefinition();
    var methodArgs = node.Method.GetGenericArguments();
    methodArgs[0] = methodArgs[0].ReplaceItemType(_sourceType, _destinationType);

    // for typical orderby expression, a unaryexpression is used that contains a 
    // func which in turn defines the type of the field that has to be used for ordering/sorting
    if (newOrderByExpr is UnaryExpression unary && unary.Operand.Type.IsGenericType)
    {
        methodArgs[1] = methodArgs[1].ReplaceItemType(typeof(string), unary.Operand.Type.GenericTypeArguments.Last());
    }
    else
    {
        methodArgs[1] = methodArgs[1].ReplaceItemType(typeof(string), typeof(int));
    }
    var orderByMethod = genericMethod.MakeGenericMethod(methodArgs);

    return Expression.Call(newObject, orderByMethod, newQuery, newOrderByExpr);
}
