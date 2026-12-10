# Task db27eff3

- **Language**: PHP
- **Target File Extension**: `.php`

## Instructions

Implement the following PHP function/method:

```php
public static function cookies(): callable
```

### Specification

Middleware that adds cookies to HTTP requests.

The options array must be set to a CookieJarInterface in order to use
cookies. This is typically handled for you by a client.

@return callable Returns a function that accepts the next handler.

### Requirements

- Validate edge cases and report/handle invalid inputs or error states appropriately.
## Output Rules

- Write idiomatic, production-ready PHP code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
