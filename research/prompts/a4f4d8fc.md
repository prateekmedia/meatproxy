# Task a4f4d8fc

- **Language**: C#
- **Target File Extension**: `.cs`

## Instructions

Implement the following C# function/method:

```cs
public override object? ReadJson(JsonReader reader, Type objectType, object? existingValue, JsonSerializer serializer)
```

### Specification

<summary>
Reads the JSON representation of the object.
</summary>
<param name="reader">The <see cref="JsonReader"/> to read from.</param>
<param name="objectType">Type of the object.</param>
<param name="existingValue">The existing value of object being read.</param>
<param name="serializer">The calling serializer.</param>
<returns>The object value.</returns>

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
## Output Rules

- Write idiomatic, production-ready C# code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
