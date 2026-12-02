// Adulthood, Reviewed in One Sentence — make.fun entry program.
// Writes one single-line product review of being an adult to
// $OUTPUT_DIR/entry.txt (UTF-8, 1-160 chars, max 25 words, no newline).

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The entry line itself: a store-review voice verdict on adult life.
// The joke lands on a specific, universal adult truth — the bills keep
// coming, nobody explains them, and the week restarts on Monday.
const ENTRY =
  "Two stars: the free trial ended at eighteen, nobody explains the billing, and the subscription renews every Monday whether you want it or not.";

// Step 1: Resolve where the entry must go.
// The harness hands us OUTPUT_DIR; fall back to a local "output" folder
// so the program still behaves sanely when run by hand.
const outputDir = process.env.OUTPUT_DIR ?? join(process.cwd(), "output");
const outputPath = join(outputDir, "entry.txt");

// Step 2: Count the words and enforce the competition's 25-word cap.
// Words are the chunks between whitespace; the count must be 1..25 and
// the text must hold no line break, link or image markup.
const words = ENTRY.split(/\s+/).filter((w) => w.length > 0);
if (words.length === 0 || words.length > 25) {
  throw new Error(`word count ${words.length} is outside the 1..25 limit`);
}
if (/[\r\n]/.test(ENTRY) || /https?:\/\//.test(ENTRY)) {
  throw new Error("entry must be a single plain-text line with no links");
}

// Step 3: Enforce the gate's character budget (1..160 characters).
// A review that is too long never reaches the judge, so check the length
// in code before anything is written to disk.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1..160 gate`);
}

// Step 4: Prepare the output directory without ever deleting it.
// mkdirSync with recursive:true only creates what is missing; it never
// removes or recreates the directory itself, keeping the sandbox safe.
mkdirSync(outputDir, { recursive: true });

// Step 5: Write exactly one line, UTF-8, with no trailing newline.
// A trailing newline would add a character the gate counts, so the file
// is written as the bare string and nothing else.
writeFileSync(outputPath, ENTRY, "utf8");

// Step 6: Read the file back and verify it byte for byte.
// The program must prove its own output, not assume the write worked:
// the bytes on disk have to equal the entry string exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: file on disk differs from entry");
}

// Step 7: Report the result so the run log shows what was produced.
// Only a short summary goes to stdout; the entry text itself stays in
// the file, where the grader reads it.
console.log(
  `wrote ${words.length} words (${ENTRY.length} chars) to ${outputPath}`,
);

