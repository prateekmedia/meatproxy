internal static ExceptionPredicate HandleInner(Func<Exception, bool> predicate)
{
    return exception =>
    {
        if (exception is AggregateException aggregateException)
        {
            //search all inner exceptions wrapped inside the AggregateException recursively
            foreach (var innerException in aggregateException.Flatten().InnerExceptions)
            {
                var matchedInAggregate = HandleInnerNested(predicate, innerException);
                if (matchedInAggregate != null)
                    return matchedInAggregate;
            }
        }

        return HandleInnerNested(predicate, exception);
    };
}
