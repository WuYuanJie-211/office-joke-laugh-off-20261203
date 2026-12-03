import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our 9-person standup ran 45 minutes and produced exactly one action item: 'Everyone reply-all confirming we all agree we need another meeting.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
mkdirSync(dir, { recursive: true });
const entryPath = join(dir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", "utf8");
chmodSync(entryPath, 0o644);

// Self-check: re-read what was written and verify the entry shape.
const written = readFileSync(entryPath, "utf8");
const body = written.replace(/\n$/, "");
if (body !== LINE) throw new Error("entry.txt does not match the joke line");
if (body.length > 200) throw new Error(`line is ${body.length} chars, over the 200-char limit`);
if (body.includes("\n")) throw new Error("entry must be exactly one line");
console.log(`OK: ${body.length} chars, one line`);
