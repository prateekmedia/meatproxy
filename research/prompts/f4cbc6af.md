# Task f4cbc6af

- **Language**: C++
- **Target File Extension**: `.cpp`

## Instructions

Implement the following C++ function/method:

```cpp
constexpr inline auto utf8_decode(const char* s, uint32_t* c, int* e) -> const char*
```

### Specification

Decode the next character, c, from s, reporting errors in e.

Since this is a branchless decoder, four bytes will be read from the
buffer regardless of the actual length of the next character. This
means the buffer _must_ have at least three bytes of zero padding
following the end of the data stream.

Errors are reported in e, which will be non-zero if the parsed
character was somehow invalid: invalid byte sequence, non-canonical
encoding, or a surrogate half.
## Output Rules

- Write idiomatic, production-ready C++ code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
