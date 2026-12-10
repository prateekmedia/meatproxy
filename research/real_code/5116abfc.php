private function createResponse(RequestInterface $request, array $options, $stream, ?float $startTime): PromiseInterface
{
    $hdrs = $this->lastHeaders;
    $this->lastHeaders = [];

    try {
        [$ver, $status, $reason, $headers] = HeaderProcessor::parseHeaders($hdrs);
    } catch (\Exception $e) {
        return P\Create::rejectionFor(
            new RequestException('An error was encountered while creating the response', $request, null, $e)
        );
    }

    [$stream, $headers] = $this->checkDecode($options, $headers, $stream);
    $stream = Psr7\Utils::streamFor($stream);
    $sink = $stream;

    if (\strcasecmp('HEAD', $request->getMethod())) {
        $sink = $this->createSink($stream, $options);
    }

    try {
        $response = new Psr7\Response($status, $headers, $sink, $ver, $reason);
    } catch (\Exception $e) {
        return P\Create::rejectionFor(
            new RequestException('An error was encountered while creating the response', $request, null, $e)
        );
    }

    if (isset($options['on_headers'])) {
        try {
            $options['on_headers']($response);
        } catch (\Exception $e) {
            return P\Create::rejectionFor(
                new RequestException('An error was encountered during the on_headers event', $request, $response, $e)
            );
        }
    }

    // Do not drain when the request is a HEAD request because they have
    // no body.
    if ($sink !== $stream) {
        $this->drain($stream, $sink, $response->getHeaderLine('Content-Length'));
    }

    $this->invokeStats($options, $request, $startTime, $response, null);

    return new FulfilledPromise($response);
}
