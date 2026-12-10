# Task ddea1c2e

- **Language**: Rust
- **Target File Extension**: `.rs`

## Instructions

Implement the following Rust function/method:

```rs
pub fn bridge_producer_consumer<P, C>(len: usize, producer: P, consumer: C) -> C::Result where P: Producer, C: Consumer<P::Item>,
```

### Specification

This helper function is used to "connect" a producer and a
consumer. You may prefer to call [`bridge`], which wraps this
function. This function will draw items from `producer` and feed
them to `consumer`, splitting and creating parallel tasks when
needed.

This is useful when you are implementing your own parallel
iterators: it is often used as the definition of the
[`drive_unindexed`] or [`drive`] methods.

[`bridge`]: fn.bridge.html
[`drive_unindexed`]: ../trait.ParallelIterator.html#tymethod.drive_unindexed
## Output Rules

- Write idiomatic, production-ready Rust code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
