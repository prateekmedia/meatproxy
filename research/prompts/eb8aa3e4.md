# Task eb8aa3e4

- **Language**: Python
- **Target File Extension**: `.py`

## Instructions

Implement the following Python function/method:

```py
def getlist(self, key, type=None):
```

### Specification

Return the list of items for a given key. If that key is not in the
`MultiDict`, the return value will be an empty list.  Just like `get`,
`getlist` accepts a `type` parameter.  All items will be converted
with the callable defined there.

:param key: The key to be looked up.
:param type: A callable that is used to cast the value in the
`MultiDict`.  If a `ValueError` is raised
by this callable the value will be removed from the list.
:return: a `list` of all the values for the key.

### Requirements

- Handle missing/null/empty inputs safely.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Python code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
