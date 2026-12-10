# Task 6ac9c6df

- **Language**: Go
- **Target File Extension**: `.go`

## Instructions

Implement the following Go function/method:

```go
func (c *Context) ClientIP() string
```

### Specification

ClientIP implements one best effort algorithm to return the real client IP.
It called c.RemoteIP() under the hood, to check if the remote IP is a trusted proxy or not.
If it is it will then try to parse the headers defined in Engine.RemoteIPHeaders (defaulting to [X-Forwarded-For, X-Real-Ip]).
If the headers are not syntactically valid OR the remote IP does not correspond to a trusted proxy,
the remote IP (coming from Request.RemoteAddr) is returned.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Go code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
