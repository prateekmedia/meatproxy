# Task bcd0e26c

- **Language**: Java
- **Target File Extension**: `.java`

## Instructions

Implement the following Java function/method:

```java
public static String rightPad(final String str, final int size, String padStr)
```

### Specification

Right pad a String with a specified String.

The String is padded to the size of `size`.

`
StringUtils.rightPad(null, *, *)      = null
StringUtils.rightPad("", 3, "z")      = "zzz"
StringUtils.rightPad("bat", 3, "yz")  = "bat"
StringUtils.rightPad("bat", 5, "yz")  = "batyz"
StringUtils.rightPad("bat", 8, "yz")  = "batyzyzy"
StringUtils.rightPad("bat", 1, "yz")  = "bat"
StringUtils.rightPad("bat", -1, "yz") = "bat"
StringUtils.rightPad("bat", 5, null)  = "bat  "
StringUtils.rightPad("bat", 5, "")    = "bat  "
`

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Java code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
