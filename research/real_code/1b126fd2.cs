public object? Annotation(Type type)
{
    if (type == null)
    {
        throw new ArgumentNullException(nameof(type));
    }

    if (_annotations != null)
    {
        if (!(_annotations is object[] annotations))
        {
            if (type.IsInstanceOfType(_annotations))
            {
                return _annotations;
            }
        }
        else
        {
            for (int i = 0; i < annotations.Length; i++)
            {
                object o = annotations[i];
                if (o == null)
                {
                    break;
                }

                if (type.IsInstanceOfType(o))
                {
                    return o;
                }
            }
        }
    }

    return null;
}
