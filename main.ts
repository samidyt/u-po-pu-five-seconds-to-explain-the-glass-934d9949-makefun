// Five Seconds to Explain the Glass — make.fun entry (program/v1).
// Writes the single-sentence defence of a house cat to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt) and echoes it to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "That glass judged my life choices all morning, so I fired it — I don't take performance reviews from drinkware.";

// Gate self-check: UTF-8 text of 1 to 200 characters, not only whitespace,
// exactly one sentence on one line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside gate 1-200`);
}
if (LINE.trim() !== LINE || /\s{2}/.test(LINE) || LINE.includes("\n")) {
  throw new Error("entry has wasted whitespace or a line break");
}
if ((LINE.match(/\./g) || []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
// No apology, no confession of guilt: a cat that apologises has lost.
if (/\b(sorry|apolog|sorry|my fault|my bad|forgive me|i confess)\b/i.test(LINE)) {
  throw new Error("entry apologises or confesses");
}
// Fresh idea only: none of the ruled-out stock lines (gravity, slippery
// edge, it-was-already-falling, it slipped, accident).
if (/\b(gravity|slippery|already falling|it slipped|accident|slipped off)\b/i.test(LINE)) {
  throw new Error("entry uses a ruled-out stock idea");
}
// Cat's own voice: first person, the glass named, unrepentant action.
if (!/\bI\b/.test(LINE) || !/\bglass\b/i.test(LINE)) {
  throw new Error("entry must be the cat speaking about the glass");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
process.stdout.write(LINE + "\n");
