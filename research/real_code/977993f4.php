public function read(string $name)
{
    /** @var \PhpOption\Option<string> */
    return Option::fromArraysValue($_ENV, $name)
        ->map(static function ($value) {
            if ($value === false) {
                return 'false';
            }

            if ($value === true) {
                return 'true';
            }

            return $value;
        })->filter(static function ($value) {
            return \is_string($value);
        });
}
