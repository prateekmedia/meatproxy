public IEnumerable<object> Annotations(Type type)
{
    if (type == null)
    {
        throw new ArgumentNullException(nameof(type));
    }

    if (_annotations == null)
    {
        yield break;
    }

    if (_annotations is object[] annotations)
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
                yield return o;
            }
        }
        yield break;
    }

    if (!type.IsInstanceOfType(_annotations))
    {
        yield break;
    }

    yield return _annotations;
}
