public static function create(RepositoryInterface $repository, $paths, $names = null, bool $shortCircuit = true, string $fileEncoding = null)
{
    $builder = $names === null ? StoreBuilder::createWithDefaultName() : StoreBuilder::createWithNoNames();

    foreach ((array) $paths as $path) {
        $builder = $builder->addPath($path);
    }

    foreach ((array) $names as $name) {
        $builder = $builder->addName($name);
    }

    if ($shortCircuit) {
        $builder = $builder->shortCircuit();
    }

    return new self($builder->fileEncoding($fileEncoding)->make(), new Parser(), new Loader(), $repository);
}
