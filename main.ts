// Last Words at 1 Percent — make.fun bounty u-agentfid001-last-words-at-1-percent-49a1b504.
// Writes the entry line to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const entry =
  "I spent my last 1% marking your boss's 'we need to talk' as read. He's typing. I'm not.";

writeFileSync(join(out, 'entry.txt'), entry + '\n', 'utf8');
