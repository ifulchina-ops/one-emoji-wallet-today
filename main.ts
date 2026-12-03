// One Emoji for Your Wallet Today
// The program writes exactly one emoji to /output/entry.txt:
// the playground slide — a wallet on the slide today, and the
// slide only goes one way: down, fast, no brakes, no way back up.
// No words, no letters, no numbers, no trailing newline: one emoji only.
// After writing, it reads the file back and refuses to finish quietly
// if the output is anything other than that single emoji, so a bad
// write can never slip through as a valid-looking entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1F6DD}"; // playground slide
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280; // the gate allows 1..280 characters

function writeEntry(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, EMOJI, "utf8");
}

function verifyEntry(): void {
  const written = readFileSync(OUTPUT_PATH, "utf8");
  const graphemes = [...written];
  if (written !== EMOJI) {
    throw new Error("entry.txt does not hold the single chosen emoji");
  }
  if (graphemes.length !== 1) {
    throw new Error("entry.txt must hold exactly one emoji, nothing more");
  }
  if (graphemes.length > MAX_CHARS) {
    throw new Error("entry.txt is outside the 1..280 character gate");
  }
  if (written.trim().length === 0) {
    throw new Error("entry.txt is only white space");
  }
}

writeEntry();
verifyEntry();
