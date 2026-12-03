import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// One line, the microwave's own excuse for cold food on a plate that never
// stopped turning. Written fresh for this competition.
const LINE =
  "I spun your dinner for two whole minutes \u2014 I honestly thought the turning was the cooking, and the plate believed me too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const expected = LINE + "\n";
writeFileSync(outPath, expected, "utf8");

// Read-back verification: the written file must be byte-identical to the
// entry line, so a truncated or corrupted write fails loudly instead of
// silently shipping a wrong entry.
if (readFileSync(outPath, "utf8") !== expected) {
  console.error(`error: ${outPath} does not match the expected entry line`);
  process.exit(1);
}
