def suitable_for(
    self, values: t.Mapping[str, t.Any], method: t.Optional[str] = None
) -> bool:
    """Check if the dict of values has enough data for url generation.

    :internal:
    """
    # if a method was given explicitly and that method is not supported
    # by this rule, this rule is not suitable.
    if (
        method is not None
        and self.methods is not None
        and method not in self.methods
    ):
        return False

    defaults = self.defaults or ()

    # all arguments required must be either in the defaults dict or
    # the value dictionary otherwise it's not suitable
    for key in self.arguments:
        if key not in defaults and key not in values:
            return False

    # in case defaults are given we ensure that either the value was
    # skipped or the value is the same as the default value.
    if defaults:
        for key, value in defaults.items():
            if key in values and value != values[key]:
                return False

    return True
