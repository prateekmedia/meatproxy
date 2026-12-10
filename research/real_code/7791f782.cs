public void AddAnnotation(object annotation)
{
    if (annotation == null)
    {
        throw new ArgumentNullException(nameof(annotation));
    }

    if (_annotations == null)
    {
        _annotations = (annotation is object[]) ? new[] { annotation } : annotation;
    }
    else
    {
        if (!(_annotations is object[] annotations))
        {
            _annotations = new[] { _annotations, annotation };
        }
        else
        {
            int index = 0;
            while (index < annotations.Length && annotations[index] != null)
            {
                index++;
            }
            if (index == annotations.Length)
            {
                Array.Resize(ref annotations, index * 2);
                _annotations = annotations;
            }
            annotations[index] = annotation;
        }
    }
}
