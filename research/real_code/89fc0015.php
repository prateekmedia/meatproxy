public function addAdapter($adapter)
{
    if (!(\is_string($adapter) && self::isAnAdapterClass($adapter)) && !($adapter instanceof AdapterInterface)) {
        throw new InvalidArgumentException(
            \sprintf(
                'Expected either an instance of %s or a class-string implementing %s',
                WriterInterface::class,
                AdapterInterface::class
            )
        );
    }

    $optional = Some::create($adapter)->flatMap(static function ($adapter) {
        return \is_string($adapter) ? $adapter::create() : Some::create($adapter);
    });

    $readers = \array_merge($this->readers, \iterator_to_array($optional));
    $writers = \array_merge($this->writers, \iterator_to_array($optional));

    return new self($readers, $writers, $this->immutable, $this->allowList);
}
