import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// LateLegend entry builder: assembles the six-line pitch, vets it
// against every contest constraint, and only then writes entry.txt.

const NL = String.fromCharCode(10);
const QUOTE = String.fromCharCode(34);

const lines: string[] = [
  "LateLegend: walk in late, leave forgiven.",
  "One tap turns traffic, trains, and chaos into a boss-ready excuse your manager laughs at instead of logging: " + QUOTE + "Sorry I'm late: my bus driver took a shortcut through a wedding, and I am now in the photos and legally a cousin." + QUOTE,
  "- 2,000+ lines by disaster and tone: sheepish, bold, absurd",
  "- Boss-safe filter: funny, never fired",
  "- One-tap copy for chat, email, standup; never repeats a line",
  "Download LateLegend - be late like a legend.",
];

function fail(reason: string): never {
  throw new Error("vetting failed: " + reason);
}

// Shape guards for the store listing: a short headline a shopper can
// scan, a hook line that opens with the one-tap promise, compact
// feature bullets, and a closing call to action that stays brief.
function vetShape(parts: string[]): void {
  const headline = parts[0];
  const hook = parts[1];
  const closing = parts[5];
  if (headline.length > 60) {
    fail("headline runs past sixty characters");
  }
  if (!headline.includes(":")) {
    fail("headline must pair the app name with its tagline");
  }
  if (!hook.startsWith("One tap")) {
    fail("hook line must open with the one-tap promise");
  }
  for (const bullet of parts.slice(2, 5)) {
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
  if (parts.length !== 6) {
    fail("expected exactly 6 lines, got " + parts.length);
  }
  if (!parts[0].startsWith("LateLegend")) {
    fail("first line must open with LateLegend");
  }
  if (!parts[5].startsWith("Download")) {
    fail("last line must open with Download");
  }
  const featureCount = parts.filter((line) => line.startsWith("- ")).length;
  if (featureCount !== 3) {
    fail("expected exactly 3 feature lines, got " + featureCount);
  }
  if (!parts.slice(2, 5).every((line) => line.startsWith("- "))) {
    fail("the three feature lines must be lines three to five");
  }
  const openQuote = parts[1].indexOf(QUOTE);
  const closeQuote = parts[1].lastIndexOf(QUOTE);
  if (openQuote < 0 || closeQuote <= openQuote) {
    fail("sample excuse must sit inside double quotes");
  }
  const sample = parts[1].slice(openQuote + 1, closeQuote);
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
