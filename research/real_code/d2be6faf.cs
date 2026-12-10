public static string Format(object value)
{
    if (value == null)
    {
        return "null";
    }
    else
    {
        switch (Type.GetTypeCode(value.GetType()))
        {
            case TypeCode.DBNull:
                return "null";
            case TypeCode.Boolean:
                return ((bool)value) ? "1" : "0";
            case TypeCode.Byte:
                return ((byte)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.SByte:
                return ((sbyte)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.UInt16:
                return ((ushort)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Int16:
                return ((short)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.UInt32:
                return ((uint)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Int32:
                return ((int)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.UInt64:
                return ((ulong)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Int64:
                return ((long)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Single:
                return ((float)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Double:
                return ((double)value).ToString(CultureInfo.InvariantCulture);
            case TypeCode.Decimal:
                return ((decimal)value).ToString(CultureInfo.InvariantCulture);
            default:
                var multiExec = GetMultiExec(value);
                if (multiExec != null)
                {
                    StringBuilder sb = null;
                    bool first = true;
                    foreach (object subval in multiExec)
                    {
                        if (first)
                        {
                            sb = GetStringBuilder().Append('(');
                            first = false;
                        }
                        else
                        {
                            sb.Append(',');
                        }
                        sb.Append(Format(subval));
                    }
                    if (first)
                    {
                        return "(select null where 1=0)";
                    }
                    else
                    {
                        return sb.Append(')').ToStringRecycle();
                    }
                }
                throw new NotSupportedException($"The type '{value.GetType().Name}' is not supported for SQL literals.");
        }
    }
}
