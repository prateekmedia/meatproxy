def _partial_build(
    self,
    endpoint: str,
    values: t.Mapping[str, t.Any],
    method: t.Optional[str],
    append_unknown: bool,
) -> t.Optional[t.Tuple[str, str, bool]]:
    """Helper for :meth:`build`.  Returns subdomain and path for the
    rule that accepts this endpoint, values and method.

    :internal:
    """
    # in case the method is none, try with the default method first
    if method is None:
        rv = self._partial_build(
            endpoint, values, self.default_method, append_unknown
        )
        if rv is not None:
            return rv

    # Default method did not match or a specific method is passed.
    # Check all for first match with matching host. If no matching
    # host is found, go with first result.
    first_match = None

    for rule in self.map._rules_by_endpoint.get(endpoint, ()):
        if rule.suitable_for(values, method):
            build_rv = rule.build(values, append_unknown)

            if build_rv is not None:
                rv = (build_rv[0], build_rv[1], rule.websocket)
                if self.map.host_matching:
                    if rv[0] == self.server_name:
                        return rv
                    elif first_match is None:
                        first_match = rv
                else:
                    return rv

    return first_match
