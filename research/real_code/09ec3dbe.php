function cachedDispatcher(callable $routeDefinitionCallback, array $options = []): Dispatcher
{
    $options += [
        'routeParser' => RouteParser\Std::class,
        'dataGenerator' => DataGenerator\MarkBased::class,
        'dispatcher' => Dispatcher\MarkBased::class,
        'routeCollector' => RouteCollector::class,
        'cacheDisabled' => false,
        'cacheDriver' => FileCache::class,
    ];

    $loader = static function () use ($routeDefinitionCallback, $options): array {
        $routeCollector = new $options['routeCollector'](
            new $options['routeParser'](),
            new $options['dataGenerator']()
        );
        assert($routeCollector instanceof RouteCollector);
        $routeDefinitionCallback($routeCollector);

        return $routeCollector->getData();
    };

    if ($options['cacheDisabled'] === true) {
        return new $options['dispatcher']($loader());
    }

    if (! array_key_exists('cacheKey', $options)) {
        throw new LogicException('Must specify "cacheKey" option');
    }

    $cache = $options['cacheDriver'];

    if (is_string($cache)) {
        $cache = new $cache();
    }

    assert($cache instanceof Cache);

    return new $options['dispatcher']($cache->get($options['cacheKey'], $loader));
}
