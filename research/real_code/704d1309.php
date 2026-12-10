private function isDuplicate(array $record): bool
{
    if (!file_exists($this->deduplicationStore)) {
        return false;
    }

    $store = file($this->deduplicationStore, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (!is_array($store)) {
        return false;
    }

    $yesterday = time() - 86400;
    $timestampValidity = $record['datetime']->getTimestamp() - $this->time;
    $expectedMessage = preg_replace('{[\r\n].*}', '', $record['message']);

    for ($i = count($store) - 1; $i >= 0; $i--) {
        list($timestamp, $level, $message) = explode(':', $store[$i], 3);

        if ($level === $record['level_name'] && $message === $expectedMessage && $timestamp > $timestampValidity) {
            return true;
        }

        if ($timestamp < $yesterday) {
            $this->gc = true;
        }
    }

    return false;
}
