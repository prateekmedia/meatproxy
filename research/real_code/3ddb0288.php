public static function toMonologLevel($level): int
{
    if (is_string($level)) {
        if (is_numeric($level)) {
            /** @phpstan-ignore-next-line */
            return intval($level);
        }

        // Contains chars of all log levels and avoids using strtoupper() which may have
        // strange results depending on locale (for example, "i" will become "İ" in Turkish locale)
        $upper = strtr($level, 'abcdefgilmnortuwy', 'ABCDEFGILMNORTUWY');
        if (defined(__CLASS__.'::'.$upper)) {
            return constant(__CLASS__ . '::' . $upper);
        }

        throw new InvalidArgumentException('Level "'.$level.'" is not defined, use one of: '.implode(', ', array_keys(static::$levels) + static::$levels));
    }

    if (!is_int($level)) {
        throw new InvalidArgumentException('Level "'.var_export($level, true).'" is not defined, use one of: '.implode(', ', array_keys(static::$levels) + static::$levels));
    }

    return $level;
}
