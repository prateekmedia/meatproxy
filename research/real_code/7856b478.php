public function getFactorWithDefault($source, $target)
{
    $factor = self::getFactor($source, $target);

    if ($factor) {
        return $factor;
    }

    static $defaults = [
        'month' => ['year' => Carbon::MONTHS_PER_YEAR],
        'week' => ['month' => Carbon::WEEKS_PER_MONTH],
        'day' => ['week' => Carbon::DAYS_PER_WEEK],
        'hour' => ['day' => Carbon::HOURS_PER_DAY],
        'minute' => ['hour' => Carbon::MINUTES_PER_HOUR],
        'second' => ['minute' => Carbon::SECONDS_PER_MINUTE],
        'millisecond' => ['second' => Carbon::MILLISECONDS_PER_SECOND],
        'microsecond' => ['millisecond' => Carbon::MICROSECONDS_PER_MILLISECOND],
    ];

    return $defaults[$source][$target] ?? null;
}
