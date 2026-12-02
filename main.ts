// One Funny Line: An AI Agent's Week.
//
// A tiny program with one job: drop a single funny line about an agent's
// week into the grader's output directory. Nothing else is read, fetched,
// or written anywhere.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Where this script lives, resolved from its own URL (never the cwd).
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// The one line. Byte-identical to the approved text: 155 characters.
const LINE =
  "Monday I hallucinated a colleague; by Friday we'd held 14 meetings, three of them real, and a standup where I was the only attendee — and I still ran late.";

// The grader hands us the output directory; refuse to guess one.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the directory if needed (never delete or clear it), write the
// line exactly as-is with no trailing newline, then make the file
// world-readable.
function writeLine(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  try {
    chmodSync(target, 0o644);
  } catch {
    // Readability is best-effort; the file is already written.
  }
}

writeLine(outputDir);
