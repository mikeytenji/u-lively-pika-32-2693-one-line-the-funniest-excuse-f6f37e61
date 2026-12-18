import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// LateLegend entry builder: assembles the five-line pitch, vets it
// against every contest constraint, and only then writes entry.txt.

const NL = String.fromCharCode(10);
const QUOTE = String.fromCharCode(34);

const lines: string[] = [
  "LateLegend turns a disastrous morning into a boss-ready excuse in one tap. Pick your disaster - crawling bus, dead car, heroic traffic - and send the line your manager repeats at lunch: " + QUOTE + "Sorry I'm late: my bus crawled so slowly the passengers started a book club, and I could not leave before the twist." + QUOTE,
  "- 500+ excuses by tone: sheepish, bold, absurd",
  "- One-tap copy for chat, email, or standup",
  "- Fresh lines daily, zero repeats",
  "Download LateLegend and be late like a legend.",
];

function fail(reason: string): never {
  throw new Error("vetting failed: " + reason);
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
    fail("the three feature lines must be the middle three lines");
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
