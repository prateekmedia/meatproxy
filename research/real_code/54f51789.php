private static function loadMixinTrait($trait)
{
    $context = eval(self::getAnonymousClassCodeForTrait($trait));
    $className = \get_class($context);

    foreach (self::getMixableMethods($context) as $name) {
        $closureBase = Closure::fromCallable([$context, $name]);

        static::macro($name, function () use ($closureBase, $className) {
            /** @phpstan-ignore-next-line */
            $context = isset($this) ? $this->cast($className) : new $className();

            try {
                // @ is required to handle error if not converted into exceptions
                $closure = @$closureBase->bindTo($context);
            } catch (Throwable $throwable) { // @codeCoverageIgnore
                $closure = $closureBase; // @codeCoverageIgnore
            }

            // in case of errors not converted into exceptions
            $closure = $closure ?: $closureBase;

            return $closure(...\func_get_args());
        });
    }
}
