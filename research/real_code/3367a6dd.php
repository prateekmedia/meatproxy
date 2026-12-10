public static function translateWith(TranslatorInterface $translator, string $key, array $parameters = [], $number = null): string
{
    $message = static::getTranslationMessageWith($translator, $key, null, $key);
    if ($message instanceof Closure) {
        return (string) $message(...array_values($parameters));
    }

    if ($number !== null) {
        $parameters['%count%'] = $number;
    }
    if (isset($parameters['%count%'])) {
        $parameters[':count'] = $parameters['%count%'];
    }

    // @codeCoverageIgnoreStart
    $choice = $translator instanceof ContractsTranslatorInterface
        ? $translator->trans($key, $parameters)
        : $translator->transChoice($key, $number, $parameters);
    // @codeCoverageIgnoreEnd

    return (string) $choice;
}
