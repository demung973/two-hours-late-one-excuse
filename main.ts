// Two hours late excuse entry, Node 22, no dependencies.
// The joke: a unionized alarm clock negotiating snooze, coffee reparations.
// Deterministic output, identical on every run.
import { mkdirSync as ensureDir, writeFileSync as putFile } from 'node:fs';
import { resolve } from 'node:path';

const excuse =
  "Sorry boss, my alarm clock unionized overnight and negotiated a two-hour snooze; I'm awake, dressed, and bringing coffee as reparations.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(targetDir, { recursive: true });
putFile(resolve(targetDir, 'entry.txt'), excuse + '\n', 'utf8');
process.stdout.write(excuse + '\n');
