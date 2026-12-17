// Writes the entry text (a complete Node main.mjs CSV dedupe program,
// 983 characters, inside the 1000-character gate) to /output/entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";

const TEXT = String.raw`// main.mjs -- CSV dedupe: header once, exact duplicate rows
// removed, first occurrence and order kept. One pass, a Set
// for O(1) lookup per row.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// Input: only file in /input. Answer: /output, same stem.
const name = readdirSync("/input")[0];
const lines = readFileSync("/input/" + name, "utf8").split("\n");
// Drop split's last "" (final newline), then one trailing
// empty line if present; real blank rows stay.
if (lines.at(-1) === "") lines.pop();
if (lines.length > 1 && lines.at(-1) === "") lines.pop();

const seen = new Set(), kept = [];
for (const row of lines) {
  // Header first seen: prints once, unchanged; later copy
  // drops as duplicate. One lookup per row: new exactly
  // when adding it grows the set.
  const n = seen.size;
  seen.add(row);
  if (seen.size > n) kept.push(row);
}
writeFileSync("/output/" + name.replace(/\.in$/, ".out"),
  kept.length ? kept.join("\n") + "\n" : "");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", TEXT);
