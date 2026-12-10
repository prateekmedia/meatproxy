# Task 71ccacde

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub fn split_to(&mut self, at: usize) -> Bytes
```

### Specification

Splits the bytes into two at the given index.

Afterwards `self` contains elements `[at, len)`, and the returned
`Bytes` contains elements `[0, at)`.

This is an `O(1)` operation that just increases the reference count and
sets a few indices.

Examples

```
use bytes::Bytes;

let mut a = Bytes::from(&b"hello world"[..]);
let b = a.split_to(5);

assert_eq!(&a[..], b" world");
assert_eq!(&b[..], b"hello");
```

Panics

Panics if `at > len`.
[must_use = "consider Bytes::advance if you don't need the other half"]
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
