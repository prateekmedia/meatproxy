# Task cbeb54b5

- **Language**: Go
- **Target File Extension**: `.go`

## Instructions

Implement the following Go function/method:

```go
func ExactMatchNaive(caseSensitive bool, normalize bool, forward bool, text *util.Chars, pattern []rune, withPos bool, slab *util.Slab) (Result, *[]int)
```

### Specification

ExactMatchNaive is a basic string searching algorithm that handles case
sensitivity. Although naive, it still performs better than the combination
of strings.ToLower + strings.Index for typical the fuzzy finder use cases where input
strings and patterns are not very long.

Since 0.15.0, this function searches for the match with the highest
bonus point, instead of stopping immediately after finding the first match.
The solution is much cheaper since there is only one possible alignment of
the pattern.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Go code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
