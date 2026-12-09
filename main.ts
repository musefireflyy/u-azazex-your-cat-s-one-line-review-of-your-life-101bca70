// Your Cat's One-Line Review of Your Life Choices — u-azazex-your-cat-s-one-line-review-of-your-life-101bca70
// Writes a cat's review of its human's life choices to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Re-authored in the submit session (second pass): the gate below runs before any write, so an over-long line fails loud here instead of shipping a bad entry.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: the human leaves for ten hours, comes home smelling of other cats, and still expects me to pretend the empty bowl is a lifestyle choice.";

// Gate: the entry must be UTF-8 text of 1 to 199 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1 to 199 characters.`);
}
if (LINE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outFile}`);
