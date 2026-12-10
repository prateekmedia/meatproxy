def _encode_params(data):


    def _to_bytes(value):
        if isinstance(value, str):
            return value.encode("utf-8")
        if isinstance(value, bytes):
            return value
        return str(value).encode("utf-8")

    if data is None:
        return None

    if isinstance(data, (str, bytes)):
        return data

    if hasattr(data, "read"):
        return data

    if not hasattr(data, "__iter__"):
        return data

    items = data.items() if isinstance(data, Mapping) else data

    pairs = []
    for key, values in items:
        if values is None:
            continue
        if isinstance(values, (str, bytes)) or not hasattr(values, "__iter__"):
            values = [values]
        for value in values:
            if value is None:
                continue
            pairs.append((_to_bytes(key), _to_bytes(value)))

    return urlencode(pairs, doseq=False)
