public static Type? GetCollectionItemType(Type type)
{
    ValidationUtils.ArgumentNotNull(type, nameof(type));

    if (type.IsArray)
    {
        return type.GetElementType();
    }
    if (ImplementsGenericDefinition(type, typeof(IEnumerable<>), out Type? genericListType))
    {
        if (genericListType!.IsGenericTypeDefinition())
        {
            throw new Exception("Type {0} is not a collection.".FormatWith(CultureInfo.InvariantCulture, type));
        }

        return genericListType!.GetGenericArguments()[0];
    }
    if (typeof(IEnumerable).IsAssignableFrom(type))
    {
        return null;
    }

    throw new Exception("Type {0} is not a collection.".FormatWith(CultureInfo.InvariantCulture, type));
}
