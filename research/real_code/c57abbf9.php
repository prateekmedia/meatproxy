public static function localeHasDiffSyntax($locale)
{
    return static::executeWithLocale($locale, function ($newLocale, TranslatorInterface $translator) {
        if (!$newLocale) {
            return false;
        }

        foreach (['ago', 'from_now', 'before', 'after'] as $key) {
            if ($translator instanceof TranslatorBagInterface &&
                self::getFromCatalogue($translator, $translator->getCatalogue($newLocale), $key) instanceof Closure
            ) {
                continue;
            }

            if ($translator->trans($key) === $key) {
                return false;
            }
        }

        return true;
    });
}
