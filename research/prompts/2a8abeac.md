# Task 2a8abeac

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub fn resolve_binary<P: AsRef<Path>>( prog: P, ) -> Result<PathBuf, CommandError>
```

### Specification

Resolves a path to a program to a path by searching for the program in
`PATH`.

If the program could not be resolved, then an error is returned.

The purpose of doing this instead of passing the path to the program
directly to Command::new is that Command::new will hand relative paths
to CreateProcess on Windows, which will implicitly search the current
working directory for the executable. This could be undesirable for
security reasons. e.g., running the search tool with the -z/--search-zip flag on an

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
