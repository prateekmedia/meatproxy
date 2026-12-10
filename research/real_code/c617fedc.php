public function matchesDomain(string $domain): bool
{
    $cookieDomain = $this->getDomain();
    if (null === $cookieDomain) {
        return true;
    }

    // Remove the leading '.' as per spec in RFC 6265.
    // https://tools.ietf.org/html/rfc6265#section-5.2.3
    $cookieDomain = \ltrim($cookieDomain, '.');

    // Domain not set or exact match.
    if (!$cookieDomain || !\strcasecmp($domain, $cookieDomain)) {
        return true;
    }

    // Matching the subdomain according to RFC 6265.
    // https://tools.ietf.org/html/rfc6265#section-5.1.3
    if (\filter_var($domain, \FILTER_VALIDATE_IP)) {
        return false;
    }

    return (bool) \preg_match('/\.' . \preg_quote($cookieDomain, '/') . '$/', $domain);
}
