# Task 5b27caaf

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export default function addBusinessDays( dirtyDate: Date | number, dirtyAmount: number ): Date
```

### Specification

@name addBusinessDays
@summary Add the specified number of business days (mon - fri) to the given date.

@description
Add the specified number of business days (mon - fri) to the given date, ignoring weekends.

@param {Date|Number} date - the date to be changed
@param {Number} amount - the amount of business days to be added. Positive decimals will be rounded using `Math.floor`, decimals less than zero will be rounded using `Math.ceil`.
@returns {Date} the new date with the business days added

### Requirements

- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
