# Task 2da06aca

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub fn add_parents<P: AsRef<Path>>( &self, path: P, ) -> (Ignore, Option<Error>)
```

### Specification

Create a new `Ignore` matcher with the parent directories of `dir`.

Note that this can only be called on an `Ignore` matcher with no
parents (i.e., `is_root` returns `true`). This will panic otherwise.

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
