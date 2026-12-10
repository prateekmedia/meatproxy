private static Func<IDataReader, object> GetTypeDeserializerImpl(
    Type type, IDataReader reader, int startBound = 0, int length = -1, bool returnNullIfFirstMissing = false
)
{
    if (length == -1)
    {
        length = reader.FieldCount - startBound;
    }

    if (reader.FieldCount <= startBound)
    {
        throw MultiMapException(reader);
    }

    var returnType = type.IsValueType ? typeof(object) : type;
    var dm = new DynamicMethod("Deserialize" + Guid.NewGuid().ToString(), returnType, new[] { typeof(IDataReader) }, type, true);
    var il = dm.GetILGenerator();

    if (IsValueTuple(type))
    {
        GenerateValueTupleDeserializer(type, reader, startBound, length, il);
    }
    else
    {
        GenerateDeserializerFromMap(type, reader, startBound, length, returnNullIfFirstMissing, il);
    }

    var funcType = System.Linq.Expressions.Expression.GetFuncType(typeof(IDataReader), returnType);
    return (Func<IDataReader, object>)dm.CreateDelegate(funcType);
}
