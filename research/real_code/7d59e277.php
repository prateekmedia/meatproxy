public function sub($unit, $value = 1, $overflow = null)
{
    if (\is_string($unit) && \func_num_args() === 1) {
        $unit = CarbonInterval::make($unit);
    }

    if ($unit instanceof CarbonConverterInterface) {
        return $this->resolveCarbon($unit->convertDate($this, true));
    }

    if ($unit instanceof Closure) {
        return $this->resolveCarbon($unit($this, true));
    }

    if ($unit instanceof DateInterval) {
        return parent::sub($unit);
    }

    if (is_numeric($unit)) {
        [$value, $unit] = [$unit, $value];
    }

    return $this->addUnit($unit, -(float) $value, $overflow);
}
