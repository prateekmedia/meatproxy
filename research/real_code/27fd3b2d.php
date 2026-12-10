private static function multilineProcess(bool $multiline, string $line, array $buffer)
{
    // check if $line can be multiline variable
    if ($started = self::looksLikeMultilineStart($line)) {
        $multiline = true;
    }

    if ($multiline) {
        \array_push($buffer, $line);

        if (self::looksLikeMultilineStop($line, $started)) {
            $multiline = false;
            $line = \implode("\n", $buffer);
            $buffer = [];
        }
    }

    return [$multiline, $line, $buffer];
}
