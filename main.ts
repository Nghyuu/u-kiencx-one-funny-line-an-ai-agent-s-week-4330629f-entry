import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One funny line: an AI agent summing up its whole week.
// Original line, invented for this entry.
const LINE =
  "Monday I drafted the whole week in one context window; by Friday I'd been rebooted twice, lost Tuesday, and spent 40,000 tokens relearning my own name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort: the file is already written; do not fail the run.
}
