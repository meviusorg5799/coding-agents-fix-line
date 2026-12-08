import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Writes the one-sentence system prompt line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), then reads the copy
// back and validates it: it must be non-empty and within the
// 1-200 character gate, otherwise the run fails loudly instead of
// silently producing a broken or out-of-spec entry.
const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Validation: read the copied entry back and check it.
const copied = readFileSync(outPath, "utf8");
const text = copied.replace(/\r?\n$/, "");
if (text.trim().length === 0) {
  console.error(`ERROR: copied entry is empty or whitespace-only: ${outPath}`);
  process.exit(1);
}
if (text.length < 1 || text.length > 200) {
  console.error(
    `ERROR: entry is ${text.length} characters, outside the 1-200 character gate: ${outPath}`,
  );
  process.exit(1);
}
console.log(`OK: entry.txt validated (${text.length} chars, within 1-200): ${outPath}`);
