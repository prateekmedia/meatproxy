# Task e6f6f8ab

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export default function differenceInCalendarISOWeeks( dirtyDateLeft: Date | number, dirtyDateRight: Date | number ): number
```

### Specification

@name differenceInCalendarISOWeeks
@summary Get the number of calendar ISO weeks between the given dates.

@description
Get the number of calendar ISO weeks between the given dates.

ISO week-numbering year: 

v2.0.0 breaking changes:

- [Changes that are common for the whole library](

@param {Date|Number} dateLeft - the later date
@param {Date|Number} dateRight - the earlier date
@returns {Number} the number of calendar ISO weeks
@throws {TypeError} 2 arguments required
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
