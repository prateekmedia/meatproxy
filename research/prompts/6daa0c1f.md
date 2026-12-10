# Task 6daa0c1f

- **Language**: Python
- **Target File Extension**: `.py`

## Instructions

Implement the following Python function/method:

```py
def inner(df, func, *args, **kwargs):
```

### Specification

Parameters
df  : (DataFrame|Series)[GroupBy]
Data (may be grouped).
func  : function
To be applied on the (grouped) data.
*kwargs  : optional
Transmitted to `df.apply()`.

### Requirements

- Handle missing/null/empty inputs safely.
## Output Rules

- Write idiomatic, production-ready Python code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
