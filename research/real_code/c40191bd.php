public function handle(array $record): bool
{
    if ($record['level'] < $this->level) {
        return false;
    }

    if (!$this->initialized) {
        // __destructor() doesn't get called on Fatal errors
        register_shutdown_function([$this, 'close']);
        $this->initialized = true;
    }

    if ($this->bufferLimit > 0 && $this->bufferSize === $this->bufferLimit) {
        if ($this->flushOnOverflow) {
            $this->flush();
        } else {
            array_shift($this->buffer);
            $this->bufferSize--;
        }
    }

    if ($this->processors) {
        /** @var Record $record */
        $record = $this->processRecord($record);
    }

    $this->buffer[] = $record;
    $this->bufferSize++;

    return false === $this->bubble;
}
