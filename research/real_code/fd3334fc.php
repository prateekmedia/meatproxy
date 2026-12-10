private function collectLogs(): void
{
    if (!file_exists($this->deduplicationStore)) {
        return;
    }

    $handle = fopen($this->deduplicationStore, 'rw+');

    if (!$handle) {
        throw new \RuntimeException('Failed to open file for reading and writing: ' . $this->deduplicationStore);
    }

    flock($handle, LOCK_EX);
    $validLogs = [];

    $timestampValidity = time() - $this->time;

    while (!feof($handle)) {
        $log = fgets($handle);
        if ($log && substr($log, 0, 10) >= $timestampValidity) {
            $validLogs[] = $log;
        }
    }

    ftruncate($handle, 0);
    rewind($handle);
    foreach ($validLogs as $log) {
        fwrite($handle, $log);
    }

    flock($handle, LOCK_UN);
    fclose($handle);

    $this->gc = false;
}
