# Task e2fadbc8

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub(super) unsafe fn spawn_fifo_in<F>(func: F, registry: &Arc<Registry>) where F: FnOnce() + Send + 'static,
```

### Specification

Spawns an asynchronous FIFO job in `registry.`

Unsafe because `registry` must not yet have terminated.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
