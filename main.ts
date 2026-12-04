// The One-Sentence Office Joke-Off
// Writes one original one-sentence office joke to entry.txt.
// Deterministic: no network, no clock, no randomness — the same
// bytes are written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: setup (boss promotes someone to team lead) pays off in a
// surprising turn (the "someone" is the office plant, promoted precisely
// because it never interrupts anyone in a meeting).
const JOKE =
  "My boss promoted the office plant to team lead because it was the only one on the team that never interrupted anyone in a meeting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
