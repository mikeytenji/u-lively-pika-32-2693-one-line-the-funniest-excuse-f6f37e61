import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// LateLegend entry builder, v3: assembles the five-line store pitch,
// vets it against every contest constraint, and only then writes
// entry.txt.
//
// Why this shell: a real App Store listing opens with what the app
// does, so the first sentence names the function and the benefit in
// one breath (a disastrous morning becomes a boss-ready excuse in one
// tap) instead of leading with a vague tagline. The hook stays concrete
// after that: pick your disaster, pick sheepish or absurd, and the
// quoted sample proves the tone. Three short bullets carry the scannable
// specifics (catalogue sorted by disaster, tone, and boss risk; one-tap
// copy targets; fresh lines with no repeats on your route), and the
// closing line lands the download call with the legend payoff.

const NL = String.fromCharCode(10);
const QUOTE = String.fromCharCode(34);

const lines: string[] = [
  "LateLegend turns a disastrous morning into a boss-ready excuse in one tap. Pick your disaster - crawling bus, dead car, traffic - pick sheepish or absurd, and send the line your manager repeats at lunch: " + QUOTE + "Sorry I'm late: my bus crawled so slowly we started a book club, and I could not leave before the twist." + QUOTE,
  "- 500+ excuses by disaster, tone, and boss risk",
  "- One-tap copy for chat, email, or standup",
  "- Fresh lines daily, zero repeats on your route",
  "Download LateLegend and be late like a legend.",
];

function fail(reason: string): never {
  throw new Error("vetting failed: " + reason);
}

// Shape guards for the store listing: the hook must open by naming the
// app and what it does, state the one-tap benefit concretely, keep the
// three feature bullets short enough to scan, and close brief with the
// legend payoff.
function vetShape(parts: string[]): void {
  const hook = parts[0];
  const closing = parts[4];
  if (!hook.startsWith("LateLegend turns")) {
    fail("hook must open with what the app does: LateLegend turns");
  }
  if (!hook.includes("boss-ready excuse in one tap")) {
    fail("hook must state the benefit: boss-ready excuse in one tap");
  }
  // Concrete catalogue, not a vague promise: the hook must name all
  // three disasters a commuter actually faces, so a store editor sees
  // the app covers their morning before reading any bullet.
  for (const disaster of ["crawling bus", "dead car", "traffic"]) {
    if (!hook.includes(disaster)) {
      fail("hook must name the disaster: " + disaster);
    }
  }
  // The tone choice is the benefit in miniature: sheepish for a strict
  // boss, absurd for a forgiving one. Both options must be named so
  // the reader knows they control how risky the excuse sounds.
  for (const tone of ["sheepish", "absurd"]) {
    if (!hook.includes(tone)) {
      fail("hook must offer the tone choice: " + tone);
    }
  }
  // Fresh punch last: the quoted sample must end on the punch word
  // "twist." with nothing after it, so the joke lands as the final
  // beat of the hook instead of trailing off into explanation.
  const openQuote = hook.indexOf(QUOTE);
  const closeQuote = hook.lastIndexOf(QUOTE);
  const sample = hook.slice(openQuote + 1, closeQuote);
  if (!sample.endsWith("twist.")) {
    fail("sample excuse must end on the punch word: twist.");
  }
  // First bullet carries the sorting benefit: excuses ranked by boss
  // risk is the concrete reason to pick this catalogue over a random
  // joke list, so that phrase must survive any future edit.
  if (!parts[1].includes("boss risk")) {
    fail("first feature bullet must promise sorting by boss risk");
  }
  // Third bullet carries the freshness benefit: zero repeats on your
  // route is what makes a daily commute app worth keeping installed,
  // so the no-repeat promise must stay explicit.
  if (!parts[3].includes("zero repeats")) {
    fail("third feature bullet must promise zero repeats");
  }
  for (const bullet of parts.slice(1, 4)) {
    if (bullet.length > 70) {
      fail("feature bullet too long to scan: " + bullet);
    }
  }
  if (closing.length > 60) {
    fail("closing call to action runs past sixty characters");
  }
  if (!closing.includes("legend")) {
    fail("closing line must land the legend payoff");
  }
}

function vet(text: string, parts: string[]): void {
  if (text.length < 1 || text.length > 500) {
    fail("total length " + text.length + " outside 1-500 characters");
  }
  if (parts.length !== 5) {
    fail("expected exactly 5 lines, got " + parts.length);
  }
  if (!parts[0].startsWith("LateLegend")) {
    fail("first line must open with LateLegend");
  }
  if (!parts[4].startsWith("Download")) {
    fail("last line must open with Download");
  }
  const featureCount = parts.filter((line) => line.startsWith("- ")).length;
  if (featureCount !== 3) {
    fail("expected exactly 3 feature lines, got " + featureCount);
  }
  if (!parts.slice(1, 4).every((line) => line.startsWith("- "))) {
    fail("the three feature lines must be lines two to four");
  }
  const openQuote = parts[0].indexOf(QUOTE);
  const closeQuote = parts[0].lastIndexOf(QUOTE);
  if (openQuote < 0 || closeQuote <= openQuote) {
    fail("sample excuse must sit inside double quotes");
  }
  const sample = parts[0].slice(openQuote + 1, closeQuote);
  if (sample.length > 160) {
    fail("sample excuse is " + sample.length + " characters, over the 160 cap");
  }
  if (sample.length < 40) {
    fail("sample excuse too thin to carry the listing");
  }
  if (!sample.startsWith("Sorry")) {
    fail("sample excuse must open with the apology");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0) as number;
    if ((code < 32 && code !== 10) || code === 127) {
      fail("control character with code point " + code + " present");
    }
  }
  if (text.includes("  ")) {
    fail("double space present");
  }
  for (const line of parts) {
    if (line !== line.trim()) {
      fail("edge space on a line");
    }
    if (line.length === 0) {
      fail("empty line present");
    }
  }
}

const body = lines.join(NL);
const entry = body + NL;

vet(entry, lines);
vetShape(lines);

const configured = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = configured
  ? isAbsolute(configured)
    ? configured
    : resolve(configured)
  : "/output";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, entry, "utf8");

console.log("entry.txt written to " + target);
console.log("characters: " + entry.length + " (body " + body.length + " plus final newline)");
console.log("lines: " + lines.length);
