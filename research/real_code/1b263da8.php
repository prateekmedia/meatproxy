private function add_proxy(RequestInterface $request, array &$options, $value, array &$params): void
{
    $uri = null;

    if (!\is_array($value)) {
        $uri = $value;
    } else {
        $scheme = $request->getUri()->getScheme();
        if (isset($value[$scheme])) {
            if (!isset($value['no']) || !Utils::isHostInNoProxy($request->getUri()->getHost(), $value['no'])) {
                $uri = $value[$scheme];
            }
        }
    }

    if (!$uri) {
        return;
    }

    $parsed = $this->parse_proxy($uri);
    $options['http']['proxy'] = $parsed['proxy'];

    if ($parsed['auth']) {
        if (!isset($options['http']['header'])) {
            $options['http']['header'] = [];
        }
        $options['http']['header'] .= "\r\nProxy-Authorization: {$parsed['auth']}";
    }
}
