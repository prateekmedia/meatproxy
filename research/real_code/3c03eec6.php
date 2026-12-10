public static function __callStatic($method, $parameters)
{
    try {
        $interval = new static(0);
        $localStrictModeEnabled = $interval->localStrictModeEnabled;
        $interval->localStrictModeEnabled = true;

        $result = static::hasMacro($method)
            ? static::bindMacroContext(null, function () use (&$method, &$parameters, &$interval) {
                return $interval->callMacro($method, $parameters);
            })
            : $interval->$method(...$parameters);

        $interval->localStrictModeEnabled = $localStrictModeEnabled;

        return $result;
    } catch (BadFluentSetterException $exception) {
        if (Carbon::isStrictModeEnabled()) {
            throw new BadFluentConstructorException($method, 0, $exception);
        }

        return null;
    }
}
