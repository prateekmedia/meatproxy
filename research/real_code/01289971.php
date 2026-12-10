public function setUnit($unit, $value = null)
{
    $unit = static::singularUnit($unit);
    $dateUnits = ['year', 'month', 'day'];
    if (\in_array($unit, $dateUnits)) {
        return $this->setDate(...array_map(function ($name) use ($unit, $value) {
            return (int) ($name === $unit ? $value : $this->$name);
        }, $dateUnits));
    }

    $units = ['hour', 'minute', 'second', 'micro'];
    if ($unit === 'millisecond' || $unit === 'milli') {
        $value *= 1000;
        $unit = 'micro';
    } elseif ($unit === 'microsecond') {
        $unit = 'micro';
    }

    return $this->setTime(...array_map(function ($name) use ($unit, $value) {
        return (int) ($name === $unit ? $value : $this->$name);
    }, $units));
}
