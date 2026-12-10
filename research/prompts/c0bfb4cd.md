# Task c0bfb4cd

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
fn par_split_whitespace(&self) -> SplitWhitespace<'_>
```

### Specification

Returns a parallel iterator over the sub-slices of a string that are
separated by any amount of whitespace.

As with `str::split_whitespace`, 'whitespace' is defined according to
the terms of the Unicode Derived Core Property `White_Space`.

Examples

```
use the parallel iterator::prelude::*;
let longest = "which is the longest word?"
    .par_split_whitespace()
    .max_by_key(|word| word.len());
assert_eq!(Some("longest"), longest);
```

### Requirements

- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
