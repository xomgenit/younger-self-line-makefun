// Entry program for the make.fun one-liner bounty
// "One Line to Your Younger Self".
//
// The whole entry is a single line of advice sent back in time.
// This program writes that line to entry.txt inside the output
// directory the grader provides, with no trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "Buy the thing, call your mother, and stop rehearsing conversations that will never happen.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message, "utf8");

console.log(`Wrote ${message.length} characters to ${join(outDir, "entry.txt")}`);

// Gate self-check: mirror the sealed scorer's rule (UTF-8 text of
// 1 to 200 characters, not only white space) and confirm the file
// on disk still matches the intended line byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
const withinGate = written.length >= 1 && written.length <= 200 && written.trim().length > 0;
if (!withinGate || written !== message) {
  throw new Error("entry.txt failed the gate self-check");
}
console.log("Gate self-check passed: entry.txt is within 1-200 characters and matches the line exactly.");
