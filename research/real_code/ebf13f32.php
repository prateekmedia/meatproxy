protected function formatArray(array $array, int $nestingLevel = 0)
{
    if ($this->maxNestingLevel > 0 && $nestingLevel > $this->maxNestingLevel) {
        return '[...]';
    }

    foreach ($array as $name => $value) {
        if ($value instanceof \DateTimeInterface) {
            $array[$name] = $this->formatDate($value, $nestingLevel + 1);
        } elseif ($value instanceof \Throwable) {
            $array[$name] = $this->formatException($value, $nestingLevel + 1);
        } elseif (is_array($value)) {
            $array[$name] = $this->formatArray($value, $nestingLevel + 1);
        } elseif (is_object($value)) {
            $array[$name] = $this->formatObject($value, $nestingLevel + 1);
        }
    }

    return $array;
}
