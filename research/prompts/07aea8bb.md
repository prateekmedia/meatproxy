# Task 07aea8bb

- **Language**: Go
- **Target File Extension**: `.go`

## Instructions

Implement the following Go function/method:

```go
func (c *cache) IncrementInt(k string, n int) (int, error)
```

### Specification

Increment an item of type int by n. Returns an error if the item's value is
not an int, or if it was not found. If there is no error, the incremented
value is returned.

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Go code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
