public function matchesPath(string $requestPath): bool
{
    $cookiePath = $this->getPath();

    // Match on exact matches or when path is the default empty "/"
    if ($cookiePath === '/' || $cookiePath == $requestPath) {
        return true;
    }

    // Ensure that the cookie-path is a prefix of the request path.
    if (0 !== \strpos($requestPath, $cookiePath)) {
        return false;
    }

    // Match if the last character of the cookie-path is "/"
    if (\substr($cookiePath, -1, 1) === '/') {
        return true;
    }

    // Match if the first character not included in cookie path is "/"
    return \substr($requestPath, \strlen($cookiePath), 1) === '/';
}
