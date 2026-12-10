def import_string(import_name: str, silent: bool = False) -> t.Any:
    try:
        if not import_name:
            raise ImportError("empty import name")

        try:
            __import__(import_name)
        except ImportError:
            if "." not in import_name:
                raise
        else:
            return sys.modules[import_name]

        module_name, _, attr = import_name.rpartition(".")
        module = sys.modules.get(module_name)
        if module is None:
            module = __import__(module_name, globals(), locals(), [attr])
        try:
            return getattr(module, attr)
        except AttributeError as exc:
            raise ImportError(str(exc)) from exc

    except ImportError as exc:
        if silent:
            return None
        raise ImportError(
            f"import_string() failed for {import_name!r}: {exc}"
        ).with_traceback(sys.exc_info()[2]) from None