public function setUnitNoOverflow($valueUnit, $value, $overflowUnit)
{
    try {
        $original = $this->avoidMutation();
        /** @var static $date */
        $date = $this->$valueUnit($value);
        $end = $original->avoidMutation()->endOf($overflowUnit);
        $start = $original->avoidMutation()->startOf($overflowUnit);
        if ($date < $start) {
            $date = $date->setDateTimeFrom($start);
        } elseif ($date > $end) {
            $date = $date->setDateTimeFrom($end);
        }

        return $date;
    } catch (BadMethodCallException | ReflectionException $exception) {
        throw new UnknownUnitException($valueUnit, 0, $exception);
    }
}
