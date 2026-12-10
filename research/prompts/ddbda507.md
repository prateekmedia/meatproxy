# Task ddbda507

- **Language**: PHP
- **Target File Extension**: `.php`

## Instructions

Implement the following PHP function/method:

```php
public static function createFromFormat(string $format, ?string $interval)
```

### Specification

Parse a string into a new the date classInterval object according to the specified format.

```
echo the date classinterval::createFromFormat('H:i', '1:30');
```

@param string      $format   Format of the $interval input string
@param string|null $interval Input string to convert into an interval

@throws \the date class\Exceptions\ParseErrorException when the $interval cannot be parsed as an interval.

@return static

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready PHP code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
