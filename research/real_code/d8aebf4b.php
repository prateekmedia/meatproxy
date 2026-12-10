private static function retryFailedRewind(callable $handler, EasyHandle $easy, array $ctx): PromiseInterface
{
    try {
        // Only rewind if the body has been read from.
        $body = $easy->request->getBody();
        if ($body->tell() > 0) {
            $body->rewind();
        }
    } catch (\RuntimeException $e) {
        $ctx['error'] = 'The connection unexpectedly failed without '
            . 'providing an error. The request would have been retried, '
            . 'but attempting to rewind the request body failed. '
            . 'Exception: ' . $e;
        return self::createRejection($easy, $ctx);
    }

    // Retry no more than 3 times before giving up.
    if (!isset($easy->options['_curl_retries'])) {
        $easy->options['_curl_retries'] = 1;
    } elseif ($easy->options['_curl_retries'] == 2) {
        $ctx['error'] = 'The cURL request was retried 3 times '
            . 'and did not succeed. The most likely reason for the failure '
            . 'is that cURL was unable to rewind the body of the request '
            . 'and subsequent retries resulted in the same error. Turn on '
            . 'the debug option to see what went wrong. See '
            . 'https://bugs.php.net/bug.php?id=47204 for more information.';
        return self::createRejection($easy, $ctx);
    } else {
        $easy->options['_curl_retries']++;
    }

    return $handler($easy->request, $easy->options);
}
