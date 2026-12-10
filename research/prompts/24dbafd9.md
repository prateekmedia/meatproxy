# Task 24dbafd9

- **Language**: Go
- **Target File Extension**: `.go`

## Instructions

Implement the following Go function/method:

```go
func (c *Command) Traverse(args []string) (*Command, []string, error)
```

### Specification

Traverse the command tree to find the command, and parse args for
each parent.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Go code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
