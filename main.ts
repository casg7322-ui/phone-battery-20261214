// One line, in the voice of a battery at 3%.
// The joke is timing: the whole charge went on hold music, and the
// human on the other end arrived exactly when there is nothing left
// to talk with. Arithmetic does the judging -- 97 spent, 3 remaining.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You spent 97% on hold with the airline; they just picked up, and I have 3%.";

// Self-checks: the brief's hard limits, verified before anything is written.
const words = line.trim().split(/\s+/);
if (words.length > 25) throw new Error(`too many words: ${words.length}`);
if (line !== line.trim()) throw new Error("entry must have no outer padding");
if (line.includes("  ")) throw new Error("entry must use single spaces");
if (line.includes("\n")) throw new Error("entry must be a single line");
const bytes = Buffer.byteLength(line + "\n", "utf8");
if (bytes < 1 || bytes > 200) throw new Error(`entry.txt size out of gate: ${bytes}`);
// Beats that must survive any edit: charge spent, hold, pickup, remainder.
for (const beat of ["97%", "on hold", "picked up", "3%"]) {
  if (!line.includes(beat)) throw new Error(`missing beat: ${beat}`);
}
// The arithmetic is the joke, so pin it: spent plus remaining is the
// whole charge, and the pickup lands on the remainder, not before it.
const spent = 97;
const remaining = 3;
if (spent + remaining !== 100) throw new Error("charge arithmetic broken");
if (line.indexOf("picked up") < line.indexOf("97%")) {
  throw new Error("pickup must come after the charge is spent");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt written: ${words.length} words, ${bytes} bytes`);
