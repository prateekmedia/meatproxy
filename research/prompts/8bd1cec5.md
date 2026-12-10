# Task 8bd1cec5

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
public static String leftPad(final String str, final int size, String padStr)
```

### Specification

Left pad a String with a specified String.

Pad to a size of `size`.

`
StringUtils.leftPad(null, *, *)      = null
StringUtils.leftPad("", 3, "z")      = "zzz"
StringUtils.leftPad("bat", 3, "yz")  = "bat"
StringUtils.leftPad("bat", 5, "yz")  = "yzbat"
StringUtils.leftPad("bat", 8, "yz")  = "yzyzybat"
StringUtils.leftPad("bat", 1, "yz")  = "bat"
StringUtils.leftPad("bat", -1, "yz") = "bat"
StringUtils.leftPad("bat", 5, null)  = "  bat"
StringUtils.leftPad("bat", 5, "")    = "  bat"
`

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
