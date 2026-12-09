// Famous Last Words Before Prod Breaks — make.fun program/v1 entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The migration is fully reversible. Probably. Deploying now.";

// Self-check the sealed scorer's gate: UTF-8 text of 1 to 140
// characters, not only whitespace, and a single line (no line breaks).
// Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  !/\S/.test(LINE) ||
  /[\r\n]/.test(LINE)
) {
  throw new Error(`Line fails the 1-140 char gate (length ${LINE.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote entry.txt (${LINE.length} chars) to ${outDir}`);
