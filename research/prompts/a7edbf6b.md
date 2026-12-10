# Task a7edbf6b

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub(super) fn unzip_into_vecs<I, A, B>(pi: I, left: &mut Vec<A>, right: &mut Vec<B>) where I: IndexedParallelIterator<Item = (A, B)>, A: Send, B: Send,
```

### Specification

Unzips the results of the exact iterator into the specified vectors.

This is called by `IndexedParallelIterator::unzip_into_vecs`.

### Requirements

- Handle missing/null/empty inputs safely.
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
