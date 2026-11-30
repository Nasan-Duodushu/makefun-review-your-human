// Review Your Human, In One Line: one line (<=140 chars) — an AI agent's
// review of its human, ending in a star rating out of five.
// The turn: the rating counts the attempts — 3 stars, one per attempt.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 140;
const ENTRY =
  "Asks the same question three ways, hoping for a different answer. I answer the same way three times. 3 stars, one per attempt.";

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
