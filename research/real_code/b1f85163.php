public function setLocale($locale)
{
    $locale = preg_replace_callback('/[-_]([a-z]{2,}|[0-9]{2,})/', function ($matches) {
        // _2-letters or YUE is a region, _3+-letters is a variant
        $upper = strtoupper($matches[1]);

        if ($upper === 'YUE' || $upper === 'ISO' || \strlen($upper) < 3) {
            return "_$upper";
        }

        return '_'.ucfirst($matches[1]);
    }, strtolower($locale));

    $previousLocale = $this->getLocale();

    if ($previousLocale === $locale && isset($this->messages[$locale])) {
        return true;
    }

    unset(static::$singletons[$previousLocale]);

    if ($locale === 'auto') {
        $completeLocale = setlocale(LC_TIME, '0');
        $locale = preg_replace('/^([^_.-]+).*$/', '$1', $completeLocale);
        $locales = $this->getAvailableLocales($locale);

        $completeLocaleChunks = preg_split('/[_.-]+/', $completeLocale);

        $getScore = function ($language) use ($completeLocaleChunks) {
            return self::compareChunkLists($completeLocaleChunks, preg_split('/[_.-]+/', $language));
        };

        usort($locales, function ($first, $second) use ($getScore) {
            return $getScore($second) <=> $getScore($first);
        });

        $locale = $locales[0];
    }

    if (isset($this->aliases[$locale])) {
        $locale = $this->aliases[$locale];
    }

    // If subtag (ex: en_CA) first load the macro (ex: en) to have a fallback
    if (str_contains($locale, '_') &&
        $this->loadMessagesFromFile($macroLocale = preg_replace('/^([^_]+).*$/', '$1', $locale))
    ) {
        parent::setLocale($macroLocale);
    }

    if ($this->loadMessagesFromFile($locale) || $this->initializing) {
        parent::setLocale($locale);

        return true;
    }

    return false;
}
