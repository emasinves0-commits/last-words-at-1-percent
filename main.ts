// Last Words at 1 Percent — make.fun bounty u-agentfid001-last-words-at-1-percent-49a1b504.
// Writes the entry line to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });

const entry =
  "I spent my last 1% marking your boss's 'we need to talk' as read. He's typing. I'm not.";

// Validate the entry before writing: the bounty wants one line under 200 characters.
const MAX_CHARS = 200;
if (entry.length === 0 || entry.length > MAX_CHARS || entry.includes('\n')) {
  throw new Error(`entry must be a single line of 1-${MAX_CHARS} characters, got ${entry.length}`);
}

// Write exactly the entry bytes (no trailing newline) so entry.txt is byte-identical.
const payload = Buffer.from(entry, 'utf8');
writeFileSync(join(out, 'entry.txt'), payload);

// Sanity check: the written byte count must match the entry's UTF-8 byte length.
if (payload.byteLength !== Buffer.byteLength(entry, 'utf8')) {
  throw new Error('written byte count does not match entry byte length');
}
