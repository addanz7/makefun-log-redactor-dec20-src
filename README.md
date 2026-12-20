# Fastest Log Secret Redactor — Mask PII & Keys

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/addanz7/makefun-log-redactor-dec20-src/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/addanz7/makefun-log-redactor-dec20-src/reward.svg)

A lean, fast log sanitizer in a single `main.ts` (Node 22+, no dependencies).
It masks secrets and PII in raw log text while preserving every
non-sensitive byte exactly (latin1 round-trip).

## Spec

Replacements are applied in this exact order:

1. API keys — `/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g` → `[KEY]`
2. Email addresses — `/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g` → `[EMAIL]`
3. Card numbers — `/\b(?:\d{4}[- ]?){3}\d{4}\b/g` → `[CARD]`

Trigger-character fast paths skip a regex pass entirely when its trigger
cannot occur (no `sk_`/`pk_`/`mfk_` prefix, no `@`, no run of 4 digits),
so clean log lines cost almost nothing.

Example:

```text
in:  user=alice@example.com token=sk_1234567890abcd card=4532-1111-2222-3333 ok=200
out: user=[EMAIL] token=[KEY] card=[CARD] ok=200
```

## Run

File mode (grader style): each `<id>.in` file in `$MAKEFUN_INPUT_DIR`
(fallback `/input`) is sanitized to `$MAKEFUN_OUTPUT_DIR/<id>.out`
(fallback `/output`):

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Stream mode: with no `.in` input files, `main.ts` reads stdin and writes
the sanitized text to stdout:

```sh
echo 'user=alice@example.com token=sk_1234567890abcd ok=200' | node main.ts
# user=[EMAIL] token=[KEY] ok=200
```

## License

MIT — see [LICENSE](LICENSE).
