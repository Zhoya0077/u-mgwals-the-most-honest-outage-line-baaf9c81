// The Most Honest Outage Line — entry program.
// Writes one status page line (at most 160 characters) to /output/entry.txt.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Every server is down, and so is the monitoring I would use to find out why. " +
  "I don't know the cause yet, and I won't invent one. " +
  "I'll post here first when I do.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Self-checking gate: the sealed scorer only accepts UTF-8 text of
// 1 to 160 characters that is not only white space. Refuse to write
// an entry that would fail the gate instead of shipping it silently.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(
    `Entry is ${ENTRY.length} characters; the gate requires 1 to 160.`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry is only white space; the gate requires real text.");
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line; it contains a newline.");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outFile}`);
