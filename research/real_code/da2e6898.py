def result_callback(self, replace: bool = False) -> t.Callable[[F], F]:
    """Adds a result callback to the command.  By default if a
    result callback is already registered this will chain them but
    this can be disabled with the `replace` parameter.  The result
    callback is invoked with the return value of the subcommand
    (or the list of return values from all subcommands if chaining
    is enabled) as well as the parameters as they would be passed
    to the main callback.

    Example::

        @click.group()
        @click.option('-i', '--input', default=23)
        def cli(input):
            return 42

        @cli.result_callback()
        def process_result(result, input):
            return result + input

    :param replace: if set to `True` an already existing result
                    callback will be removed.

    .. versionchanged:: 8.0
        Renamed from ``resultcallback``.

    .. versionadded:: 3.0
    """

    def decorator(f: F) -> F:
        old_callback = self._result_callback

        if old_callback is None or replace:
            self._result_callback = f
            return f

        def function(__value, *args, **kwargs):  # type: ignore
            inner = old_callback(__value, *args, **kwargs)  # type: ignore
            return f(inner, *args, **kwargs)

        self._result_callback = rv = update_wrapper(t.cast(F, function), f)
        return rv

    return decorator
