protected static function bindMacroContext($context, callable $callable)
{
    static::$macroContextStack[] = $context;
    $exception = null;
    $result = null;

    try {
        $result = $callable();
    } catch (Throwable $throwable) {
        $exception = $throwable;
    }

    array_pop(static::$macroContextStack);

    if ($exception) {
        throw $exception;
    }

    return $result;
}
