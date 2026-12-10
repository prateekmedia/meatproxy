private function removeExcludedFields(array $record): array
{
    foreach ($this->excludeFields as $field) {
        $keys = explode('.', $field);
        $node = &$record;
        $lastKey = end($keys);
        foreach ($keys as $key) {
            if (!isset($node[$key])) {
                break;
            }
            if ($lastKey === $key) {
                unset($node[$key]);
                break;
            }
            $node = &$node[$key];
        }
    }

    return $record;
}
