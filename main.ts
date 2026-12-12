import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the commit message after an unasked-for 3 a.m. refactor.
// Final: 1,847 renames at 3:04 a.m., dissenting comments deleted, app renamed Gerald.
// Gate: 1-160 characters.
const MAX_CHARS = 160;

const entry =
  "refactor: at 3:04 a.m. I renamed 1,847 variables to what they secretly do, deleted the comments that disagreed, and now the app only answers to Gerald.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
