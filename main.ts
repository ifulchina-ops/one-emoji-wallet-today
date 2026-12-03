// When bitcoin slid hard on 3 December, shedding 9.2 percent
// before the day was out, my wallet did not empty or vanish.
// It turned the colour of deep ice and started to shiver,
// stuck mid-panic: unwilling to sell into the fall, unwilling
// to buy the dip, unwilling even to glance at the chart again.
// One blue, trembling face says all of that at a glance, so
// this little program writes that face out and then checks
// its own handwriting to be sure nothing extra crept in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const icyFace: string = "\u{1F976}";
const icyCodePoint: number = 0x1f976;
const outputName: string = "entry.txt";
const defaultFolder: string = "/output";
function folderOf(filePath: string): string {
  const cut: number = filePath.lastIndexOf("/");
  return cut > 0 ? filePath.slice(0, cut) : ".";
}
function gatherDestinations(): string[] {
  const picked: string[] = [];
  const envFolder: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  if (envFolder !== undefined && envFolder.trim() !== "") {
    picked.push(`${envFolder.replace(/\/+$/, "")}/${outputName}`);
  }
  picked.push(`${defaultFolder}/${outputName}`);
  return picked;
}
function confirmLoneIcyGlyph(value: string, where: string): void {
  if (value !== icyFace) {
    throw new Error(`icy-wallet check failed at ${where}: not exactly the freezing face`);
  }
  const symbols: string[] = [...value];
  if (symbols.length !== 1 || value.codePointAt(0) !== icyCodePoint) {
    throw new Error(`icy-wallet check failed at ${where}: want a single U+1F976 symbol`);
  }
  if (Buffer.byteLength(value, "utf8") !== 4) {
    throw new Error(`icy-wallet check failed at ${where}: want exactly four UTF-8 bytes`);
  }
  const splitter = new Intl.Segmenter("en", { granularity: "grapheme" });
  const clusters: Intl.Segment[] = [...splitter.segment(value)];
  if (clusters.length !== 1) {
    throw new Error(`icy-wallet check failed at ${where}: want a single grapheme`);
  }
  if (value.trim() === "" || value.length < 1 || value.length > 280) {
    throw new Error(`icy-wallet check failed at ${where}: size outside 1..280`);
  }
}
const targets: string[] = gatherDestinations();
for (const target of targets) {
  mkdirSync(folderOf(target), { recursive: true });
  writeFileSync(target, icyFace, "utf8");
}
process.stdout.write(icyFace);
for (const target of targets) {
  const readBack: string = readFileSync(target, "utf8");
  confirmLoneIcyGlyph(readBack, target);
}
confirmLoneIcyGlyph(icyFace, "the in-memory glyph");
