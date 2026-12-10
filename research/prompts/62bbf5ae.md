# Task 62bbf5ae

- **Language**: C
- **Target File Extension**: `.c`

## Instructions

Implement the following C function/method:

```c
int prepareClientToWrite(client *c)
```

### Specification

This function is called every time we are going to transmit new data
to the client. The behavior is the following:

If the client should receive new data (normal clients will) the function
returns C_OK, and make sure to install the write handler in our event
loop so that when the socket is writable new data gets written.

If the client should not receive new data, because it is a fake client
(used to load AOF in memory), a master or because the setup of the write
handler failed, the function returns C_ERR.

### Requirements

- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready C code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
