// SPF 5000
// Writes the director-chosen line selling sunscreen to a vampire
// to MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It is SPF 5000, blocks 100% of sunlight, and comes in a coffin-shaped bottle. One drop and you can finally attend a beach party without bursting into flames.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate validation (the competition's sealed scorer requires 1-199
// characters, a single line, and not only whitespace).
const body = LINE.trim();
if (body.length < 1 || body.length > 199) {
  throw new Error(
    `entry must be 1-199 characters, got ${body.length} characters`,
  );
}
if (/\n/.test(body)) {
  throw new Error("entry must be a single line with no newline inside it");
}
if (body.length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the file on disk must be byte-identical to
// what was written, and its text must still pass the 1-199 gate.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
const readBack = written.trim();
if (readBack.length < 1 || readBack.length > 199) {
  throw new Error(
    `read-back entry must be 1-199 characters, got ${readBack.length} characters`,
  );
}
console.log(`wrote entry.txt (${LINE.length} characters): ${LINE}`);
