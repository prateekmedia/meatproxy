public void RemoveAnnotations(Type type)
{
    if (type == null)
    {
        throw new ArgumentNullException(nameof(type));
    }

    if (_annotations != null)
    {
        if (!(_annotations is object?[] annotations))
        {
            if (type.IsInstanceOfType(_annotations))
            {
                _annotations = null;
            }
        }
        else
        {
            int index = 0;
            int keepCount = 0;
            while (index < annotations.Length)
            {
                object? o = annotations[index];
                if (o == null)
                {
                    break;
                }

                if (!type.IsInstanceOfType(o))
                {
                    annotations[keepCount++] = o;
                }

                index++;
            }

            if (keepCount != 0)
            {
                while (keepCount < index)
                {
                    annotations[keepCount++] = null;
                }
            }
            else
            {
                _annotations = null;
            }
        }
    }
}
