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

// Gate check, mirroring the sealed scorer in RULES.txt.
// WHY each rule exists (the scorer checks the file, not our intent):
//   - length 1-199 chars: the gate rejects anything outside this window,
//     so a line that is too long or empty scores zero regardless of wit.
//   - non-whitespace: a line of only spaces passes a length check but
//     carries no review, so the scorer treats it as empty.
//   - single line, no \r or \n: the entry must be ONE line; an embedded
//     newline would split the review into two lines and fail the gate.
//   - no control characters (< 0x20, except tab): control bytes are not
//     printable review text and the scorer rejects them as malformed.
// Each failure names the exact rule violated so a bad line is diagnosable
// from the error alone, without re-reading RULES.txt.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 199) {
    throw new Error(
      `gate rule violated: length ${line.length} chars, allowed 1-199`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("gate rule violated: line must be non-whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate rule violated: line must be a single line (no \\r or \\n)");
  }
  for (const ch of line) {
    const cp = ch.codePointAt(0)!;
    if (cp < 0x20 && ch !== "\t") {
      throw new Error(
        `gate rule violated: control character U+${cp.toString(16).padStart(4, "0")} not allowed`,
      );
    }
  }
}

// Trailing-newline guard: the file writer appends exactly one "\n" after
// LINE, so LINE itself must not end with one — a trailing newline inside
// LINE would make entry.txt end with a blank line and, worse, would mean
// the stored line no longer matches the 173-char line the funnel chose.
// Reject (do not silently strip) so a bad LINE is caught, not hidden.
if (LINE.endsWith("\n") || LINE.endsWith("\r")) {
  throw new Error("gate rule violated: LINE must not end with a newline");
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
