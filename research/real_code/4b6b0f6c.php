public static function isHostInNoProxy(string $host, array $noProxyArray): bool
{
    if (\strlen($host) === 0) {
        throw new InvalidArgumentException('Empty host provided');
    }

    // Strip port if present.
    [$host] = \explode(':', $host, 2);

    foreach ($noProxyArray as $area) {
        // Always match on wildcards.
        if ($area === '*') {
            return true;
        }

        if (empty($area)) {
            // Don't match on empty values.
            continue;
        }

        if ($area === $host) {
            // Exact matches.
            return true;
        }
        // Special match if the area when prefixed with ".". Remove any
        // existing leading "." and add a new leading ".".
        $area = '.' . \ltrim($area, '.');
        if (\substr($host, -(\strlen($area))) === $area) {
            return true;
        }
    }

    return false;
}
