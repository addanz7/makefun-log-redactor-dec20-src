#!/usr/bin/env node
// Fastest log secret redactor: mask API keys, emails and card numbers,
// in that exact order, leaving every other byte untouched.
// latin1 round-tripping keeps non-sensitive bytes identical byte-for-byte.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const KEY_RE = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const CARD_RE = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

function redact(buf) {
  let text = buf.toString('latin1');
  // Fast paths: skip a regex entirely when its trigger character is
  // absent (most log lines carry no secret at all). Order is unchanged.
  if (text.includes('_')) text = text.replace(KEY_RE, '[KEY]');
  if (text.includes('@')) text = text.replace(EMAIL_RE, '[EMAIL]');
  if (/\d/.test(text)) text = text.replace(CARD_RE, '[CARD]');
  return Buffer.from(text, 'latin1');
}

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

let cases = [];
if (existsSync(inDir)) {
  cases = readdirSync(inDir).filter((f) => f.endsWith('.in')).sort();
}

if (cases.length > 0) {
  mkdirSync(outDir, { recursive: true });
  for (const name of cases) {
    const clean = redact(readFileSync(join(inDir, name)));
    writeFileSync(join(outDir, name.slice(0, -'.in'.length) + '.out'), clean);
  }
} else {
  process.stdout.write(redact(readFileSync(0)));
}
