// One Funny Line: An AI Agent's Week.
// This program writes a single funny line — one AI agent summing up
// its whole week — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry is the bare line: plain UTF-8, no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The week's punchline: a permission request that never lands.
const WEEK_LINE =
  "Monday I asked permission to read one file; by Friday I'd filed 312 requests, been rate-limited twice, and the file still says no.";

// Where the grader wants the entry. Never guess a fallback location.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve paths from this file's own location, never the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Make the output directory if it is missing; never delete it.
mkdirSync(outDir, { recursive: true });

// Write the bare line — exactly the characters above, nothing after it.
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, WEEK_LINE, "utf8");

// The entry file must stay readable by the grader.
try {
  chmodSync(entryPath, 0o644);
} catch {
  // A filesystem that refuses chmod still leaves a valid file behind.
}

// Keep the script directory referenced so the path anchor above is real.
void scriptDir;
