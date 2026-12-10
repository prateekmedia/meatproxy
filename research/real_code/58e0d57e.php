private function regexHasCapturingGroups(string $regex): bool
{
    if (strpos($regex, '(') === false) {
        // Needs to have at least a ( to contain a capturing group
        return false;
    }

    // Semi-accurate detection for capturing groups
    return (bool) preg_match(
        '~
            (?:
                \(\?\(
              | \[ [^\]\\\\]* (?: \\\\ . [^\]\\\\]* )* \]
              | \\\\ .
            ) (*SKIP)(*FAIL) |
            \(
            (?!
                \? (?! <(?![!=]) | P< | \' )
              | \*
            )
        ~x',
        $regex
    );
}
