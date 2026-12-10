public function toPeriod($end = null, $interval = null, $unit = null)
{
    if ($unit) {
        $interval = CarbonInterval::make("$interval ".static::pluralUnit($unit));
    }

    $period = (new CarbonPeriod())->setDateClass(static::class)->setStartDate($this);

    if ($interval) {
        $period->setDateInterval($interval);
    }

    if (\is_int($end) || \is_string($end) && ctype_digit($end)) {
        $period->setRecurrences($end);
    } elseif ($end) {
        $period->setEndDate($end);
    }

    return $period;
}
