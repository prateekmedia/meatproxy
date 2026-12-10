public function addReader($reader)
{
    if (!(\is_string($reader) && self::isAnAdapterClass($reader)) && !($reader instanceof ReaderInterface)) {
        throw new InvalidArgumentException(
            \sprintf(
                'Expected either an instance of %s or a class-string implementing %s',
                ReaderInterface::class,
                AdapterInterface::class
            )
        );
    }

    $optional = Some::create($reader)->flatMap(static function ($reader) {
        return \is_string($reader) ? $reader::create() : Some::create($reader);
    });

    $readers = \array_merge($this->readers, \iterator_to_array($optional));

    return new self($readers, $this->writers, $this->immutable, $this->allowList);
}
