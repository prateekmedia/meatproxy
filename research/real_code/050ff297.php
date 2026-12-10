public function toRegionName(DateTimeInterface $date = null, $isDst = 1)
{
    $name = $this->getName();
    $firstChar = substr($name, 0, 1);

    if ($firstChar !== '+' && $firstChar !== '-') {
        return $name;
    }

    $date = $date ?: Carbon::now($this);

    // Integer construction no longer supported since PHP 8
    // @codeCoverageIgnoreStart
    try {
        $offset = @$this->getOffset($date) ?: 0;
    } catch (Throwable $e) {
        $offset = 0;
    }
    // @codeCoverageIgnoreEnd

    $name = @timezone_name_from_abbr('', $offset, $isDst);

    if ($name) {
        return $name;
    }

    foreach (timezone_identifiers_list() as $timezone) {
        if (Carbon::instance($date)->tz($timezone)->getOffset() === $offset) {
            return $timezone;
        }
    }

    return false;
}
