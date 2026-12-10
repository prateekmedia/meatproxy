# Task c4afef88

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
public <T, F extends CompletionStage<T>> Supplier<CompletionStage<T>> decorateCompletionStage( ScheduledExecutorService scheduler, Supplier<F> supplier)
```

### Specification

Implement `decorateCompletionStage` to perform decorate completion stage according to the signature and parameter names above.

### Requirements

- Handle missing/null/empty inputs safely.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
