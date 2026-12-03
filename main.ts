// Wallet Overboard — one emoji for a wallet underwater after the crash.
// The entry is the ring buoy: still afloat, begging for a lifeline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string = "\u{1F6DF}";
const WANTED_CODE_POINT: number = 0x1f6df;

function graphemeCount(text: string): number {
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  let count = 0;
  for (const _part of segmenter.segment(text)) {
    count += 1;
  }
  return count;
}

function checkEntry(text: string): void {
  if (graphemeCount(text) !== 1) {
    throw new Error("entry must hold exactly one grapheme");
  }
  const points = [...text];
  if (points.length !== 1) {
    throw new Error("entry must hold exactly one code point");
  }
  if (text.codePointAt(0) !== WANTED_CODE_POINT) {
    throw new Error("entry code point drifted from U+1F6DF");
  }
  if (points.length < 1 || points.length > 280) {
    throw new Error("entry length outside the 1..280 gate");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (Buffer.byteLength(text, "utf8") !== 4) {
    throw new Error("entry must stay the bare 4-byte buoy, nothing attached");
  }
}

function outputDirs(): string[] {
  const dirs: string[] = [];
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    dirs.push(fromEnv);
  }
  if (!dirs.includes("/output")) {
    dirs.push("/output");
  }
  return dirs;
}

function writeVerified(dir: string): boolean {
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, ENTRY, "utf8");
  const back = readFileSync(target, "utf8");
  checkEntry(back);
  return back === ENTRY;
}

function main(): void {
  checkEntry(ENTRY);
  let verified = 0;
  for (const dir of outputDirs()) {
    try {
      if (writeVerified(dir)) {
        verified += 1;
      }
    } catch (err) {
      const why = err instanceof Error ? err.message : "unknown write failure";
      process.stderr.write("skip " + dir + ": " + why + "\n");
    }
  }
  if (verified === 0) {
    throw new Error("no output directory holds a verified entry.txt");
  }
  process.stdout.write(ENTRY + "\n");
}

main();
