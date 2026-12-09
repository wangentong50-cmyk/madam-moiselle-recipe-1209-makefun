// How to Make Madam Moiselle Perfume — make.fun entry.
// Angle: fit the whole recipe into the 280-char gate — every public
// note with a drop count, maceration, and safety — while saying
// plainly it is inspired-by, not the proprietary formula.
// Writes one text (1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Inspired-by, not proprietary: 80ml perfumer's alcohol + drops: bergamot12 orange8 mandarin6 orange-blossom6 rose8 jasmine6 ylang3 mimosa2 patchouli5 vetiver2 vanilla3 tonka2 opoponax1 white-musk4. Macerate dark 3wks, shake wk1, filter. Patch-test; flammable, keep from eyes.`;

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry text is ${LINE.length} chars, outside 1-280`);
}
if (LINE.trim() !== LINE || LINE.trim().length === 0) {
  throw new Error("entry text must be non-empty and trimmed");
}
console.log(`Gate check passed: ${LINE.length} chars.`);
// Structure: all three note families, maceration, and safety present.
for (const part of ["bergamot12", "rose8", "patchouli5", "Macerate", "Patch-test"]) {
  if (!LINE.includes(part)) throw new Error(`recipe missing ${part}`);
}
console.log("Structure check passed: notes, maceration, safety.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
