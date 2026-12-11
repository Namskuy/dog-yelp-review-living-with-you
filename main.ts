// Your Dog's One-Line Yelp Review of Living With You.
// Writes a single Yelp-style review line, from the dog's point of view,
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR when set).
// The line was chosen by the funnel in FUNNEL.md: it beat the two control
// lines from the sister campaign on twist + consequence (dead-cat second
// twist, whole birthday cake lost).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars. Dave locks the fridge with a chair. I open it. Last Tuesday I ate his birthday cake, all 6 slices. He blamed the cat. The cat died in 2019. I let him believe it.";

// Gate check, mirroring the sealed scorer: UTF-8 text, 1-199 characters,
// not only whitespace, a single line with no control characters.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(`line is ${line.length} chars, gate allows 1-199`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20 && ch !== "\t") {
      throw new Error("line contains a control character");
    }
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
