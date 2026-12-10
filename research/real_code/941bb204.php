private static function parseValue(string $value)
{
    if (\trim($value) === '') {
        return Success::create(Value::blank());
    }

    return \array_reduce(\iterator_to_array(Lexer::lex($value)), static function (Result $data, string $token) {
        return $data->flatMap(static function (array $data) use ($token) {
            return self::processToken($data[1], $token)->map(static function (array $val) use ($data) {
                return [$data[0]->append($val[0], $val[1]), $val[2]];
            });
        });
    }, Success::create([Value::blank(), self::INITIAL_STATE]))->flatMap(static function (array $result) {
        if (in_array($result[1], self::REJECT_STATES, true)) {
            return Error::create('a missing closing quote');
        }

        return Success::create($result[0]);
    })->mapError(static function (string $err) use ($value) {
        return self::getErrorMessage($err, $value);
    });
}
