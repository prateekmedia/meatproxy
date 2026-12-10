public static function make($interval, $unit = null)
{
    if ($unit) {
        $interval = "$interval ".Carbon::pluralUnit($unit);
    }

    if ($interval instanceof DateInterval) {
        return static::instance($interval);
    }

    if ($interval instanceof Closure) {
        return new static($interval);
    }

    if (!\is_string($interval)) {
        return null;
    }

    return static::makeFromString($interval);
}
