# Task b2eeb0f3

- **Language**: Python
- **Target File Extension**: `.py`

## Instructions

Implement the following Python function/method:

```py
def _parse_challenge( self, request: Request, response: Response, auth_header: str ) -> "_DigestAuthChallenge":
```

### Specification

Returns a challenge from a Digest WWW-Authenticate header.
These take the form of:
`Digest realm="realm@host.com",qop="auth,auth-int",nonce="abc",opaque="xyz"`

### Requirements

- Handle missing/null/empty inputs safely.
- Validate edge cases and report/handle invalid inputs or error states appropriately.
- Process elements/input iteratively with clean boundary handling.
## Output Rules

- Write idiomatic, production-ready Python code.
- Match the exact function/method signature specified above.
- Return **only** the code for the function/method (and any minimal local helpers/constants if strictly needed), with no extra explanation outside the code block.
