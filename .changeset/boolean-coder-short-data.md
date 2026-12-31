---
"@fuel-ts/abi-coder": patch
---

Decoding a `bool` from a buffer with too few bytes left at the read offset now throws a decode error instead of silently returning `false`
