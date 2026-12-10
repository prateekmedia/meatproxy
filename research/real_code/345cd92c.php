private function addVariableRoute(string $httpMethod, array $routeData, $handler): void
{
    [$regex, $variables] = $this->buildRegexForRoute($routeData);

    if (isset($this->methodToRegexToRoutesMap[$httpMethod][$regex])) {
        throw new BadRouteException(sprintf(
            'Cannot register two routes matching "%s" for method "%s"',
            $regex,
            $httpMethod
        ));
    }

    $this->methodToRegexToRoutesMap[$httpMethod][$regex] = new Route(
        $httpMethod,
        $handler,
        $regex,
        $variables
    );
}
