# Task acdd64d6

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
public static int indexOf(final Object[] array, final Object objectToFind, int startIndex)
```

### Specification

Finds the index of the given object in the array starting at the given index.
This method returns `#INDEX_NOT_FOUND` (`-1`) for a `null` input array.
A negative startIndex is treated as zero. A startIndex larger than the array
length will return `#INDEX_NOT_FOUND` (`-1`).

@param array  the array to search through for the object, may be `null`
@param objectToFind  the object to find, may be `null`
@param startIndex  the index to start searching at

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
