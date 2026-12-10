def merge_setting(request_setting, session_setting, dict_class=OrderedDict):
    if session_setting is None:
        return request_setting
    if request_setting is None:
        return session_setting

    both_mappings = isinstance(session_setting, Mapping) and isinstance(
        request_setting, Mapping
    )
    if not both_mappings:
        return request_setting

    merged = dict_class(session_setting.items())
    merged.update(request_setting.items())

    # A key explicitly set to None on the request removes the session value.
    for key in [k for k, v in merged.items() if v is None]:
        del merged[key]

    return merged