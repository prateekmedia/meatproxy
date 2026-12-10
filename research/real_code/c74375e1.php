public function checkRedirect(RequestInterface $request, array $options, ResponseInterface $response)
{
    if (\strpos((string) $response->getStatusCode(), '3') !== 0
        || !$response->hasHeader('Location')
    ) {
        return $response;
    }

    $this->guardMax($request, $response, $options);
    $nextRequest = $this->modifyRequest($request, $options, $response);

    if (isset($options['allow_redirects']['on_redirect'])) {
        ($options['allow_redirects']['on_redirect'])(
            $request,
            $response,
            $nextRequest->getUri()
        );
    }

    $promise = $this($nextRequest, $options);

    // Add headers to be able to track history of redirects.
    if (!empty($options['allow_redirects']['track_redirects'])) {
        return $this->withTracking(
            $promise,
            (string) $nextRequest->getUri(),
            $response->getStatusCode()
        );
    }

    return $promise;
}
