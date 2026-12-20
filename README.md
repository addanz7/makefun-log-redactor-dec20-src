# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/addanz7/makefun-log-redactor-dec20-src/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/addanz7/makefun-log-redactor-dec20-src/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

Sanitize raw log text byte-for-byte, replacing in exact order: API keys `(sk|pk|mfk)_[A-Za-z0-9_-]{12,}` -> `[KEY]`, emails -> `[EMAIL]`, card numbers -> `[CARD]`. Non-sensitive bytes are untouched (latin1 round-trip).

Harness mode reads `$MAKEFUN_INPUT_DIR/<id>.in` (fallback `/input`) and writes `$MAKEFUN_OUTPUT_DIR/<id>.out` (fallback `/output`); with no input files it reads stdin and writes stdout.

Run: `node main.mjs`
