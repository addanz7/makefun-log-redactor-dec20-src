import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const KEY_RE = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD_RE = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function sanitize(text) {
  let out = text;
  // Fast paths: skip a regex pass entirely when its trigger cannot occur.
  // The key check looks for an actual prefix, not just any underscore, and
  // the card check requires a run of 4 digits before paying for the regex.
  if (out.includes("sk_") || out.includes("pk_") || out.includes("mfk_")) {
    out = out.replace(KEY_RE, "[KEY]");
  }
  if (out.includes("@")) out = out.replace(EMAIL_RE, "[EMAIL]");
  if (/\d{4}/.test(out)) out = out.replace(CARD_RE, "[CARD]");
  return out;
}

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  let inputs = [];
  if (existsSync(inputDir)) {
    inputs = readdirSync(inputDir).filter((name) => name.endsWith(".in")).sort();
  }

  if (inputs.length === 0) {
    const raw = readFileSync(0, "latin1");
    process.stdout.write(Buffer.from(sanitize(raw), "latin1"));
    return;
  }

  mkdirSync(outputDir, { recursive: true });
  for (const name of inputs) {
    const raw = readFileSync(join(inputDir, name), "latin1");
    const id = name.slice(0, -3);
    writeFileSync(join(outputDir, `${id}.out`), sanitize(raw), "latin1");
  }
}

main();
