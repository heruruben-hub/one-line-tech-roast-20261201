// One-Line Tech Roast — make.fun entry (program/v1, Node 22).
//
// The program writes a single roast line about AI to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace,
// so the line is validated here before it is written.

import { mkdirSync, writeFileSync } from "node:fs";

// The roast: AI email summarisation promises to clear the inbox, but the
// summary itself just becomes one more unread email. The setup (400 unread
// emails) snaps to a punchline the reader did not see coming, aimed at a
// specific, recognisable AI feature rather than a generic cloud joke.
const ROAST =
  "My AI summarised 400 unread emails into one email I still won't open.";

// Validate the roast line before it is written: it must be non-empty,
// non-blank, and within the gate's 1-160 character limit.
function validate(line: string): void {
  if (!line.trim()) {
    throw new Error("roast line must not be empty or only whitespace");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(`roast line must be 1-160 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("roast line must be a single line (no newline characters)");
  }
}

validate(ROAST);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST + "\n", "utf8");
console.log(`wrote ${ROAST.length} characters to /output/entry.txt`);
