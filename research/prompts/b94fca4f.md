# Task b94fca4f

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export function refCount<T>(): MonoTypeOperatorFunction<T>
```

### Specification

Make a `ConnectableObservable` behave like a ordinary observable and automates the way
you can connect to it.

Internally it counts the subscriptions to the observable and subscribes (only once) to the source if
the number of subscriptions is larger than 0. If the number of subscriptions is smaller than 1, it
unsubscribes from the source. This way you can make sure that everything before the *published*
refCount has only a single subscription independently of the number of subscribers to the target
observable.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
