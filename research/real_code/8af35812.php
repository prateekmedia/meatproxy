private static function translateWordsByKeys($keys, $messages, $key): array
{
    return array_map(function ($wordKey) use ($messages, $key) {
        $message = $key === 'from' && isset($messages[$wordKey.'_regexp'])
            ? $messages[$wordKey.'_regexp']
            : ($messages[$wordKey] ?? null);

        if (!$message) {
            return '>>DO NOT REPLACE<<';
        }

        $parts = explode('|', $message);

        return $key === 'to'
            ? self::cleanWordFromTranslationString(end($parts))
            : '(?:'.implode('|', array_map([static::class, 'cleanWordFromTranslationString'], $parts)).')';
    }, $keys);
}
