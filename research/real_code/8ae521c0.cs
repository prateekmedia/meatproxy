private static bool CanConvertPrimitive(Type from, Type to)
{
    if (from == to)
    {
        // same type
        return true;
    }

    int fromMask = 0;
    int toMask = 0;

    for (int i = 0; i < PrimitiveTypes.Length; i++)
    {
        if (PrimitiveTypes[i] == from)
        {
            fromMask = WideningMasks[i];
        }
        else if (PrimitiveTypes[i] == to)
        {
            toMask = 1 << i;
        }

        if (fromMask != 0 && toMask != 0)
        {
            break;
        }
    }

    return (fromMask & toMask) != 0;
}
