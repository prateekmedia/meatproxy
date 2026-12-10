public function set($name, $value = null)
{
    $properties = \is_array($name) ? $name : [$name => $value];

    foreach ($properties as $key => $value) {
        switch (Carbon::singularUnit(rtrim($key, 'z'))) {
            case 'year':
                $this->y = $value;

                break;

            case 'month':
                $this->m = $value;

                break;

            case 'week':
                $this->d = $value * static::getDaysPerWeek();

                break;

            case 'day':
                $this->d = $value;

                break;

            case 'daysexcludeweek':
            case 'dayzexcludeweek':
                $this->d = $this->weeks * static::getDaysPerWeek() + $value;

                break;

            case 'hour':
                $this->h = $value;

                break;

            case 'minute':
                $this->i = $value;

                break;

            case 'second':
                $this->s = $value;

                break;

            case 'milli':
            case 'millisecond':
                $this->microseconds = $value * Carbon::MICROSECONDS_PER_MILLISECOND + $this->microseconds % Carbon::MICROSECONDS_PER_MILLISECOND;

                break;

            case 'micro':
            case 'microsecond':
                $this->f = $value / Carbon::MICROSECONDS_PER_SECOND;

                break;

            default:
                if ($this->localStrictModeEnabled ?? Carbon::isStrictModeEnabled()) {
                    throw new UnknownSetterException($key);
                }

                $this->$key = $value;
        }
    }

    return $this;
}
