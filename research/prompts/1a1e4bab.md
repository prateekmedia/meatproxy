# Task 1a1e4bab

- **Language**: TypeScript
- **Target File Extension**: `.ts`

## Instructions

Implement the following TypeScript function/method:

```ts
export default function formatISO9075( dirtyDate: Date | number, dirtyOptions?: FormatISO9075Options ): string
```

### Specification

@name formatISO9075
@summary Format the date according to the ISO 9075 standard (

@description
Return the formatted date string in ISO 9075 format. Options may be passed to control the parts and notations of the date.

@param {Date|Number} date - the original date
@param {Object} [options] - an object with options.
@param {'extended'|'basic'} [options.format='extended'] - if 'basic', hide delimiters between date and time values.

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
## Output Rules

- Write idiomatic, production-ready TypeScript code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
