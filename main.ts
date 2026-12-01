// Sincerely Not Sorry: A Housecat's One-Line Apology
// Entry program: writes one single-sentence housecat apology to entry.txt.
// Run: node main.ts  (MAKEFUN_OUTPUT_DIR defaults to /output)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I knocked your coffee onto the keyboard because it was sitting exactly where my tail goes, and I refuse to apologise for having a tail.";

function checkGate(text: string, label: string): void {
  const length = [...text].length;
  if (text.trim().length === 0) {
    throw new Error(`${label}: text is blank`);
  }
  if (length < 1 || length > 200) {
    throw new Error(`${label}: length ${length} is outside the 1-200 char gate`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error(`${label}: entry must be a single line, no line breaks`);
  }
  const sentences = text
    .split(/[.!?]+/)
    .filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(
      `${label}: expected exactly one sentence, found ${sentences.length}`,
    );
  }
}

function main(): void {
  checkGate(LINE, "winning line");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  const readBack = readFileSync(outPath, "utf8");
  checkGate(readBack, "read-back entry.txt");
  if (readBack !== LINE) {
    throw new Error("read-back text does not match the winning line");
  }
  console.log(`Wrote ${[...LINE].length} chars to ${outPath}`);
}

main();
