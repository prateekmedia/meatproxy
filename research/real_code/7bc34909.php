public function __call($method, $parameters)
{
    if (static::hasMacro($method)) {
        return static::bindMacroContext($this, function () use (&$method, &$parameters) {
            return $this->callMacro($method, $parameters);
        });
    }

    $roundedValue = $this->callRoundMethod($method, $parameters);

    if ($roundedValue !== null) {
        return $roundedValue;
    }

    if (preg_match('/^(?<method>add|sub)(?<unit>[A-Z].*)$/', $method, $match)) {
        return $this->{$match['method']}($parameters[0], $match['unit']);
    }

    try {
        $this->set($method, \count($parameters) === 0 ? 1 : $parameters[0]);
    } catch (UnknownSetterException $exception) {
        if ($this->localStrictModeEnabled ?? Carbon::isStrictModeEnabled()) {
            throw new BadFluentSetterException($method, 0, $exception);
        }
    }

    return $this;
}
