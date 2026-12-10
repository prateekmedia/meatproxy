internal static Func<IDataReader, object> GetDapperRowDeserializer(IDataRecord reader, int startBound, int length, bool returnNullIfFirstMissing)
{
    var fieldCount = reader.FieldCount;
    if (length == -1)
    {
        length = fieldCount - startBound;
    }

    if (fieldCount <= startBound)
    {
        throw MultiMapException(reader);
    }

    var effectiveFieldCount = Math.Min(fieldCount - startBound, length);

    DapperTable table = null;

    return
        r =>
        {
            if (table == null)
            {
                string[] names = new string[effectiveFieldCount];
                for (int i = 0; i < effectiveFieldCount; i++)
                {
                    names[i] = r.GetName(i + startBound);
                }
                table = new DapperTable(names);
            }

            var values = new object[effectiveFieldCount];

            if (returnNullIfFirstMissing)
            {
                values[0] = r.GetValue(startBound);
                if (values[0] is DBNull)
                {
                    return null;
                }
            }

            if (startBound == 0)
            {
                for (int i = 0; i < values.Length; i++)
                {
                    object val = r.GetValue(i);
                    values[i] = val is DBNull ? null : val;
                }
            }
            else
            {
                var begin = returnNullIfFirstMissing ? 1 : 0;
                for (var iter = begin; iter < effectiveFieldCount; ++iter)
                {
                    object obj = r.GetValue(iter + startBound);
                    values[iter] = obj is DBNull ? null : obj;
                }
            }
            return new DapperRow(table, values);
        };
}
