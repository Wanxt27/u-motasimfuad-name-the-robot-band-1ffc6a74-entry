// Name the Robot Band — make.fun entry (program/v1, Node 22, stdlib only).
// Writes one funny robot band name plus its hit song, a single line of
// 1-200 characters, to /output/entry.txt. Nothing else is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The Self-Checkout Machines \u2014 hit single 'Unexpected Item in the Bagging Area' played on loop until security escorted the band out.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (entry.trim().length === 0 || entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be exactly one non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
