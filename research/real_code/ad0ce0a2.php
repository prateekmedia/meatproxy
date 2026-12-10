public function handleBatch(array $records): void
{
    /** @var Record[] $messages */
    $messages = [];

    foreach ($records as $record) {
        if (!$this->isHandling($record)) {
            continue;
        }

        if ($this->processors) {
            /** @var Record $record */
            $record = $this->processRecord($record);
        }

        $messages[] = $record;
    }

    if (!empty($messages)) {
        $this->send((string) $this->getFormatter()->formatBatch($messages));
    }
}
