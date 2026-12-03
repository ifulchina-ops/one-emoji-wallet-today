// One Emoji for Your Wallet Today
// The program writes exactly one emoji to entry.txt:
// the low battery — a wallet drained to its last red bar today,
// still blinking, still losing charge, one more red candle from
// switching off. The balance is not gone yet; it is worse than
// gone, it is almost gone and everyone can see the warning.
// No words, no letters, no numbers, no trailing newline: one
// emoji only. After writing, it reads the file back and refuses
// to finish quietly if the output is anything other than that
// single emoji, so a bad write can never slip through as a
// valid-looking entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1FAAB}"; // low battery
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
    if ([...written].length !== 1 || written.codePointAt(0) !== 0x1faab) {
      throw new Error("entry.txt must be the single low-battery codepoint");
    }
    if (written.length > MAX_CHARS || written.trim().length === 0) {
      throw new Error("entry.txt is outside the 1..280 character gate");
    }
  }
}

writeEntry();
verifyEntry();
