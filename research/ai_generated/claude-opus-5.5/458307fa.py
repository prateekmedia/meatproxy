def send(
    self,
    request: "Request",
    *,
    stream: bool = False,
    auth: typing.Union["AuthTypes", "UseClientDefault", None] = USE_CLIENT_DEFAULT,
    follow_redirects: typing.Union[bool, "UseClientDefault"] = USE_CLIENT_DEFAULT,
) -> "Response":
    if self._state == ClientState.CLOSED:
        raise RuntimeError("Cannot send a request, as the client has been closed.")
    self._state = ClientState.OPENED

    if isinstance(follow_redirects, UseClientDefault):
        follow_redirects = self.follow_redirects

    auth = self._build_request_auth(request, auth)
    response = self._send_handling_auth(
        request,
        auth=auth,
        follow_redirects=follow_redirects,
        history=[],
    )

    try:
        if not stream:
            response.read()
    except BaseException:
        response.close()
        raise

    return response