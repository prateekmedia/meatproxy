def best_match(self, matches, default=None):
    """Returns the best match from a list of possible matches based
    on the specificity and quality of the client. If two items have the
    same quality and specificity, the one is returned that comes first.

    :param matches: a list of matches to check for
    :param default: the value that is returned if none match
    """
    result = default
    best_quality = -1
    best_specificity = (-1,)
    for server_item in matches:
        match = self._best_single_match(server_item)
        if not match:
            continue
        client_item, quality = match
        specificity = self._specificity(client_item)
        if quality <= 0 or quality < best_quality:
            continue
        # better quality or same quality but more specific => better match
        if quality > best_quality or specificity > best_specificity:
            result = server_item
            best_quality = quality
            best_specificity = specificity
    return result
