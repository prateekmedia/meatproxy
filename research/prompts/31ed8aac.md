# Task 31ed8aac

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export function materialize<T>(): OperatorFunction<T, Notification<T> & ObservableNotification<T>>
```

### Specification

Represents all of the notifications from the source Observable as `next`
emissions the Markdown parser with their original types within `Notification`
objects.

<span class="informal">Wraps `next`, `error` and `complete` emissions in
`Notification` objects, emitted as `next` on the output Observable.
</span>

![](materialize.png)

`materialize` returns an Observable that emits a `next` notification for each
`next`, `error`, or `complete` emission of the source Observable. When the
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
