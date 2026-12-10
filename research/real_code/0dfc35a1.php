public function flush(): void
{
    if ($this->bufferSize === 0) {
        return;
    }

    $passthru = null;

    foreach ($this->buffer as $record) {
        if ($record['level'] >= $this->deduplicationLevel) {
            $passthru = $passthru || !$this->isDuplicate($record);
            if ($passthru) {
                $this->appendRecord($record);
            }
        }
    }

    // default of null is valid as well as if no record matches duplicationLevel we just pass through
    if ($passthru === true || $passthru === null) {
        $this->handler->handleBatch($this->buffer);
    }

    $this->clear();

    if ($this->gc) {
        $this->collectLogs();
    }
}
