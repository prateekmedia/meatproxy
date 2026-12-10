def update(self, *args, **kwargs):
    """Replace headers in this object with items from another
    headers object and keyword arguments.

    To extend existing keys instead of replacing, use :meth:`extend`
    instead.

    If provided, the first argument can be another :class:`Headers`
    object, a :class:`MultiDict`, :class:`dict`, or iterable of
    pairs.

    .. versionadded:: 1.0
    """
    if len(args) > 1:
        raise TypeError(f"update expected at most 1 arguments, got {len(args)}")

    if args:
        mapping = args[0]

        if isinstance(mapping, (Headers, MultiDict)):
            for key in mapping.keys():
                self.setlist(key, mapping.getlist(key))
        elif isinstance(mapping, dict):
            for key, value in mapping.items():
                if isinstance(value, (list, tuple)):
                    self.setlist(key, value)
                else:
                    self.set(key, value)
        else:
            for key, value in mapping:
                self.set(key, value)

    for key, value in kwargs.items():
        if isinstance(value, (list, tuple)):
            self.setlist(key, value)
        else:
            self.set(key, value)
