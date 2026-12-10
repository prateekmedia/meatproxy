public function addWriter($writer)
{
    if (!(\is_string($writer) && self::isAnAdapterClass($writer)) && !($writer instanceof WriterInterface)) {
        throw new InvalidArgumentException(
            \sprintf(
                'Expected either an instance of %s or a class-string implementing %s',
                WriterInterface::class,
                AdapterInterface::class
            )
        );
    }

    $optional = Some::create($writer)->flatMap(static function ($writer) {
        return \is_string($writer) ? $writer::create() : Some::create($writer);
    });

    $writers = \array_merge($this->writers, \iterator_to_array($optional));

    return new self($this->readers, $writers, $this->immutable, $this->allowList);
}
