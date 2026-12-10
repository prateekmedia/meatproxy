# Task dcc1eb72

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export function defaultIfEmpty<T, R>(defaultValue: R): OperatorFunction<T, T | R>
```

### Specification

Emits a given value if the source Observable completes without emitting any
`next` value, otherwise mirrors the source Observable.

<span class="informal">If the source Observable turns out to be empty, then
this operator will emit a default value.</span>

![](defaultIfEmpty.png)

`defaultIfEmpty` emits the values emitted by the source Observable or a
specified default value if the source Observable is empty (completes without
having emitted any `next` value).

Example
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
