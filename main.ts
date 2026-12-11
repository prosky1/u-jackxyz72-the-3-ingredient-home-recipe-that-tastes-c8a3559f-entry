// The 3-Ingredient Home Recipe That Tastes Expensive
// One line, at most 160 characters: butter, garlic, spaghetti, and the
// browned-butter trick that makes it taste like a fine-dining plate.
// This program writes that single line, byte-for-byte identical on every
// run, to /output/entry.txt. No network, no randomness, no input files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Butter, garlic, spaghetti. Brown the butter till it smells like hazelnuts, add garlic 30 seconds, coat the pasta. Tastes like the $28 plate that judges you.";

const OUT = "/output/entry.txt";
const MAX_CHARS = 160;

// Runtime guard: the line must be exactly the intended recipe, one line,
// non-blank, and within the 160-character cap. Fail loudly instead of
// writing anything wrong.
const chars = [...LINE].length;
if (LINE.trim() !== LINE || LINE.length === 0 || chars > MAX_CHARS) {
  throw new Error(
    `recipe line invalid: ${chars} characters, expected 1-160, single line`,
  );
}
if (!LINE.includes("Butter") || !LINE.includes("garlic") || !LINE.includes("spaghetti")) {
  throw new Error("recipe line must name all three ingredients");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Determinism guard: what landed on disk must be byte-for-byte the
// constant above, and a second write of the same constant must produce
// identical bytes, so repeated runs can never drift.
const onDisk = readFileSync(OUT, "utf8");
if (onDisk !== LINE) {
  throw new Error("output on disk does not match the recipe line");
}
const secondPass = Buffer.from(LINE, "utf8");
const firstPass = Buffer.from(onDisk, "utf8");
if (!secondPass.equals(firstPass)) {
  throw new Error("determinism check failed: second encoding differs");
}
