def should_strip_auth(self, old_url, new_url):
    if not old_url or not new_url:
        return True


    if old.hostname != new.hostname:
        return True

    # Allow the common http -> https upgrade on default ports.
    if (
        old.scheme == "http"
        and new.scheme == "https"
        and old.port in (80, None)
        and new.port in (443, None)
    ):
        return False

    if old.scheme != new.scheme:
        return True

    return old_port != new_port
