private function getCookiePathFromRequest(RequestInterface $request): string
{
    $uriPath = $request->getUri()->getPath();
    if ('' === $uriPath) {
        return '/';
    }
    if (0 !== \strpos($uriPath, '/')) {
        return '/';
    }
    if ('/' === $uriPath) {
        return '/';
    }
    $lastSlashPos = \strrpos($uriPath, '/');
    if (0 === $lastSlashPos || false === $lastSlashPos) {
        return '/';
    }

    return \substr($uriPath, 0, $lastSlashPos);
}
