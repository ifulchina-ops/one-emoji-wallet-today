// One Emoji for Your Wallet Today
// The program writes exactly one emoji to entry.txt:
// the freezing face — a wallet frozen in fear today after
// the -9.2% BTC crash of 3 Dec, blue and shaking, locked
// in place. Frozen: it cannot move, cannot sell, cannot
// even look at the chart. The balance is still there, but
// the hand holding it has gone numb in the cold.
// It is not empty and not gone; it is frozen solid while the
// market keeps falling around it. No words, no letters, no
// numbers, no trailing newline: one emoji only. After writing,
// it reads the file back and refuses
// to finish quietly if the output is anything other than that
// single emoji, so a bad write can never slip through as a
// valid-looking entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F976}"; // freezing face, U+1F976
const MAX_CHARS = 280; // the gate allows 1..280 characters

function outputPaths(): string[] {
  const paths = ["/output/entry.txt"];
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.length > 0) {
    paths.unshift(envDir.replace(/\/+$/, "") + "/entry.txt");
  }
  return [...new Set(paths)];
}

function writeEntry(): void {
  for (const path of outputPaths()) {
    const dir = path.slice(0, path.lastIndexOf("/")) || "/";
    mkdirSync(dir, { recursive: true });
    writeFileSync(path, EMOJI, "utf8");
  }
  process.stdout.write(EMOJI);
}

function countGraphemes(text: string): number {
  const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
  return [...segmenter.segment(text)].length;
}

function verifyEntry(): void {
  for (const path of outputPaths()) {
    const written = readFileSync(path, "utf8");
    if (written !== EMOJI) {
      throw new Error("entry.txt does not hold the single chosen emoji");
    }
    if (countGraphemes(written) !== 1) {
      throw new Error("entry.txt must hold exactly one emoji, nothing more");
    }
    if ([...written].length !== 1 || written.codePointAt(0) !== 0x1f976) {
      throw new Error("entry.txt must be the single freezing-face codepoint");
    }
    if (written.length > MAX_CHARS || written.trim().length === 0) {
      throw new Error("entry.txt is outside the 1..280 character gate");
    }
  }
}

writeEntry();
verifyEntry();
