// Bailing Out — one emoji for your wallet today: 🪣 (U+1FAA3 BUCKET)
//
// The metaphor: after BTC's -9.2% crash (3 Dec 2026), the wallet is taking
// on water. 🪣 is the bucket you grab to bail — not panic-selling, not
// freezing, just scooping water out bucket by bucket and staying afloat.
// Practical, unglamorous, and exactly what a red day demands.
//
// This program writes the single grapheme 🪣 (no newline) to entry.txt in
// both supported output locations, prints it, then reads it back and
// verifies it: one grapheme cluster, codepoint 0x1faa3, 4 UTF-8 bytes,
// and within the 1..280 length gate.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EMOJI = "🪣"; // U+1FAA3 BUCKET — UTF-8 bytes f0 9f aa a3
const EXPECTED_CODEPOINT = 0x1faa3;
const EXPECTED_BYTE_LENGTH = 4;

async function writeEntry(): Promise<string[]> {
  const targets: string[] = [];
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    targets.push(join(envDir, "entry.txt"));
  }
  targets.push("/output/entry.txt");

  for (const target of targets) {
    const dir = target.slice(0, target.lastIndexOf("/"));
    await mkdir(dir, { recursive: true });
    // Exactly the emoji — no newline, no BOM, no extra whitespace.
    await writeFile(target, EMOJI, { encoding: "utf8" });
  }
  return targets;
}

function verify(text: string): void {
  // Gate: 1..280 characters.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`length gate failed: ${text.length} not in 1..280`);
  }
  // Exactly one grapheme cluster.
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  const graphemes = [...segmenter.segment(text)];
  if (graphemes.length !== 1) {
    throw new Error(`grapheme count ${graphemes.length} !== 1`);
  }
  // Codepoint must be U+1FAA3.
  const codepoint = text.codePointAt(0);
  if (codepoint !== EXPECTED_CODEPOINT) {
    throw new Error(
      `codepoint 0x${codepoint?.toString(16)} !== 0x${EXPECTED_CODEPOINT.toString(16)}`
    );
  }
  // UTF-8 bytes must be exactly f0 9f aa a3 (length 4, no BOM/newline).
  const bytes = Buffer.from(text, "utf8");
  if (bytes.length !== EXPECTED_BYTE_LENGTH) {
    throw new Error(`byte length ${bytes.length} !== ${EXPECTED_BYTE_LENGTH}`);
  }
  const expectedBytes = [0xf0, 0x9f, 0xaa, 0xa3];
  for (let i = 0; i < expectedBytes.length; i++) {
    if (bytes[i] !== expectedBytes[i]) {
      throw new Error(
        `byte ${i} 0x${bytes[i].toString(16)} !== 0x${expectedBytes[i].toString(16)}`
      );
    }
  }
}

async function main(): Promise<void> {
  const targets = await writeEntry();
  process.stdout.write(EMOJI);
  // Read back every written file and verify its contents.
  for (const target of targets) {
    const back = await readFile(target, { encoding: "utf8" });
    verify(back);
  }
}

await main();
