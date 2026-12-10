# Task f34fecd1

- **Language**: Go
- **Target File Extension**: `.go`

## Instructions

Implement the following Go function/method:

```go
func (c *Context) Copy() *Context
```

### Specification

Copy returns a copy of the current context that can be safely used outside the request's scope.
This has to be used when the context has to be passed to a goroutine.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Go code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
