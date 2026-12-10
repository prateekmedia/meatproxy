# Task fc6cd2c4

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export function takeLast<T>(count: number): MonoTypeOperatorFunction<T>
```

### Specification

Waits for the source to complete, then emits the last N values from the source,
as specified by the `count` argument.

![](takeLast.png)

`takeLast` results in an observable that will hold values up to `count` values in memory,
until the source completes. It then pushes all values in memory to the consumer, in the
order they were received from the source, then notifies the consumer that it is
complete.

If for some reason the source completes before the `count` supplied to `takeLast` is reached,

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
