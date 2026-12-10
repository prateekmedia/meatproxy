# Task ab8c3ad3

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
public static <T1> TypeAdapterFactory newTypeHierarchyFactory( final Class<T1> clazz, final TypeAdapter<T1> typeAdapter)
```

### Specification

Returns a factory for all subtypes of `typeAdapter`. We do a runtime check to confirm
that the deserialized type matches the type requested.

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
