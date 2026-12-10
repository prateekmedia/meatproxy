private function add_verify(RequestInterface $request, array &$options, $value, array &$params): void
{
    if ($value === false) {
        $options['ssl']['verify_peer'] = false;
        $options['ssl']['verify_peer_name'] = false;

        return;
    }

    if (\is_string($value)) {
        $options['ssl']['cafile'] = $value;
        if (!\file_exists($value)) {
            throw new \RuntimeException("SSL CA bundle not found: $value");
        }
    } elseif ($value !== true) {
        throw new \InvalidArgumentException('Invalid verify request option');
    }

    $options['ssl']['verify_peer'] = true;
    $options['ssl']['verify_peer_name'] = true;
    $options['ssl']['allow_self_signed'] = false;
}
