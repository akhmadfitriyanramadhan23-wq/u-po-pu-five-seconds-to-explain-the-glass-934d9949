// Five Seconds to Explain the Glass — u-po-pu-five-seconds-to-explain-the-glass-934d9949
// Writes ONE sentence, in the house cat's own voice, to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, not only whitespace. No apology, no confession:
// the most convincing case a cat can make for itself.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 200;
const MIN_CHARS = 1;

const ENTRY =
  "Milo here: the blue tumbler was parked in my sun patch on the oak sill all morning, so I relocated it with one paw, and now the kitchen floor has its own drinking fountain.";

// Gate check: entry must be UTF-8, 1-200 characters, not only whitespace.
const len = [...ENTRY].length;
if (len < MIN_CHARS || len > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${len} outside ${MIN_CHARS}-${MAX_CHARS} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars to /output/entry.txt`);
