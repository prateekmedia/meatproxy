public static function cookies(): callable
{
    return static function (callable $handler): callable {
        return static function ($request, array $options) use ($handler) {
            if (empty($options['cookies'])) {
                return $handler($request, $options);
            } elseif (!($options['cookies'] instanceof CookieJarInterface)) {
                throw new \InvalidArgumentException('cookies must be an instance of GuzzleHttp\Cookie\CookieJarInterface');
            }
            $cookieJar = $options['cookies'];
            $request = $cookieJar->withCookieHeader($request);
            return $handler($request, $options)
                ->then(
                    static function (ResponseInterface $response) use ($cookieJar, $request): ResponseInterface {
                        $cookieJar->extractCookies($request, $response);
                        return $response;
                    }
                );
        };
    };
}
