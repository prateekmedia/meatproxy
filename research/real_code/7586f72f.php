public function add($unit, $value = 1, $overflow = null)
{
    if (\is_string($unit) && \func_num_args() === 1) {
        $unit = CarbonInterval::make($unit);
    }

    if ($unit instanceof CarbonConverterInterface) {
        return $this->resolveCarbon($unit->convertDate($this, false));
    }

    if ($unit instanceof Closure) {
        return $this->resolveCarbon($unit($this, false));
    }

    if ($unit instanceof DateInterval) {
        return parent::add($unit);
    }

    if (is_numeric($unit)) {
        [$value, $unit] = [$unit, $value];
    }

    return $this->addUnit($unit, $value, $overflow);
}
