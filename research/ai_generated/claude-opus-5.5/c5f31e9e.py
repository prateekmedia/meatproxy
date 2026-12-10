def _is_incomplete_option(args: t.List[str], param: "Parameter") -> bool:
    def _start_of_option(value: str) -> bool:
        if not value:
            return False
        return not value[0].isalnum()

    if not isinstance(param, Option):
        return False
    if param.is_flag or param.count:
        return False
    if not args:
        return False

    last_option = None

    # Only the last `nargs` args can still be waiting to be consumed by an option.
    for index, arg in enumerate(reversed(args)):
        if index + 1 > param.nargs:
            break
        if _start_of_option(arg):
            last_option = arg
            break

    return last_option is not None and last_option in param.opts
