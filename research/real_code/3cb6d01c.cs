public static Expression ForEach(ParameterExpression loopVar, Expression collection, Expression loopContent)
{
    if (collection.Type.IsArray)
    {
        return ForEachArrayItem(loopVar, collection, loopContent);
    }
    var getEnumerator = collection.Type.GetInheritedMethod("GetEnumerator");
    var getEnumeratorCall = Expression.Call(collection, getEnumerator);
    var enumeratorType = getEnumeratorCall.Type;
    var enumeratorVar = Variable(enumeratorType, "enumerator");
    var enumeratorAssign = Assign(enumeratorVar, getEnumeratorCall);
    var moveNext = enumeratorType.GetInheritedMethod("MoveNext");
    var moveNextCall = Expression.Call(enumeratorVar, moveNext);
    var breakLabel = Label("LoopBreak");
    var loop = Block(new[] { enumeratorVar, loopVar },
        enumeratorAssign,
        Using(enumeratorVar,
            Loop(
                IfThenElse(
                    moveNextCall,
                    Block(Assign(loopVar, ToType(Property(enumeratorVar, "Current"), loopVar.Type)), loopContent),
                    Break(breakLabel)
                ),
            breakLabel)));
    return loop;
    static Expression ForEachArrayItem(ParameterExpression loopVar, Expression array, Expression loopContent)
    {
        var breakLabel = Label("LoopBreak");
        var index = Variable(typeof(int), "sourceArrayIndex");
        var initialize = Assign(index, Constant(0, typeof(int)));
        var loop = Block(new[] { index, loopVar },
            initialize,
            Loop(
                IfThenElse(
                    LessThan(index, ArrayLength(array)),
                    Block(Assign(loopVar, ArrayAccess(array, index)), loopContent, PostIncrementAssign(index)),
                    Break(breakLabel)
                ),
            breakLabel));
        return loop;
    }
    static Expression Using(Expression disposable, Expression body)
    {
        Expression disposeCall;
        if (typeof(IDisposable).IsAssignableFrom(disposable.Type))
        {
            disposeCall = Expression.Call(disposable, DisposeMethod);
        }
        else
        {
            if (disposable.Type.IsValueType)
            {
                return body;
            }
            var disposableVariable = Variable(typeof(IDisposable), "disposableVariable");
            var assignDisposable = Assign(disposableVariable, TypeAs(disposable, typeof(IDisposable)));
            disposeCall = Block(new[] { disposableVariable }, assignDisposable, IfNullElse(disposableVariable, Empty, Expression.Call(disposableVariable, DisposeMethod)));
        }
        return TryFinally(body, disposeCall);
    }
}
