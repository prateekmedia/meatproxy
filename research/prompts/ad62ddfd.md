# Task ad62ddfd

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
private EnumValueDescriptor findValueByNameAndExtension(EnumDescriptor desc, JsonElement jsonElement)
```

### Specification

Finds an enum value in the given `EnumDescriptor` that matches the given JSON element,
either by name if the current adapter is using `EnumSerialization#NAME`, otherwise by
number. If matching by name, it uses the extension value if it is defined, otherwise it uses
its default value.

@throws IllegalArgumentException if a matching name/number was not found

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
