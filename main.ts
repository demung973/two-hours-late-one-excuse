// Two Hours Late, One Perfect Excuse (Node 22, standard library only).
// Writes the one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader). Deterministic: every run writes identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Sorry boss, my alarm clock unionized overnight and negotiated a two-hour snooze; I'm awake, dressed, and bringing coffee as reparations.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
