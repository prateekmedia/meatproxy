public static function instance($object = null, $objectDump = null)
{
    $tz = $object;

    if ($tz instanceof static) {
        return $tz;
    }

    if ($tz === null) {
        return new static();
    }

    if (!$tz instanceof DateTimeZone) {
        $tz = static::getDateTimeZoneFromName($object);
    }

    if ($tz === false) {
        if (Carbon::isStrictModeEnabled()) {
            throw new InvalidTimeZoneException('Unknown or bad timezone ('.($objectDump ?: $object).')');
        }

        return false;
    }

    return new static($tz->getName());
}
