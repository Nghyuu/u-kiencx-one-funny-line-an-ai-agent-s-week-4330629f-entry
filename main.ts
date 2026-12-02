// One Funny Line: An AI Agent's Week — entry 2.
//
// Writes a single funny line summing up an AI agent's week to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22, standard library only.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: a week that starts with a hallucinated colleague and
// ends with the agent late to a meeting it held alone.
const LINE =
  "Monday I hallucinated a colleague; by Friday we'd held 14 meetings, three of them real, and a standup where I was the only attendee — and I still ran late.";

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // The grading sandbox may run as a restricted user on a root-owned
    // directory; a failed chmod must never fail the run.
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
safeChmod(outFile, 0o644);
