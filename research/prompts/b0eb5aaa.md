# Task b0eb5aaa

- **Language**: C
- **Target File Extension**: `.c`

## Instructions

Implement the following C function/method:

```c
voidpf ZLIB_INTERNAL zcalloc (voidpf opaque, unsigned items, unsigned size)
```

### Specification

This table is used to remember the original form of pointers
to large buffers (64K). Such pointers are normalized with a zero offset.
Since MSDOS is not a preemptive multitasking OS, this table is not
protected from concurrent access. This hack doesn't work anyway on
a protected system like OS/2. Use Microsoft C instead.
## Output Rules

- Write idiomatic, production-ready C code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
