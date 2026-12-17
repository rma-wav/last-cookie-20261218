// Last Cookie Excuse: A One-Line Comedy Bout
// Gate: UTF-8 text, 1-120 characters, not only whitespace.
// Judge order: (1) a real excuse for eating the last Christmas cookie,
// (2) funny on first read via a clear surprising turn, (3) original, not a
// stock line with a cookie swapped in, (4) short and well timed,
// (5) family-friendly plain English, no brands, no links.
// The judge brief also warns against cheap puns, so crumb/dough jokes were
// rejected on sight during drafting.
//
// ---- Candidate generation: 24 lines, 6 families ----
// Family A: noble sacrifice / taking the blame for everyone
//  A1. I ate the last Christmas cookie so nobody else had to live with the guilt.
//  A2. I was saving you from temptation. You are welcome. Yes, I ate the last Christmas cookie.
//  A3. Someone had to be the villain at Christmas dinner, so I ate the last Christmas cookie.
//  A4. I took the blame before anyone could fight over it and ate the last Christmas cookie.
// Family B: Santa, rules, and household law
//  B1. Santa left the last Christmas cookie with no name on it, so legally it was mine.
//  B2. The plate said cookies for Santa, but he never showed, so I ate the last Christmas cookie.
//  B3. House rules: an unnamed Christmas cookie belongs to whoever finds it. I found it.
//  B4. I checked the list twice. The last Christmas cookie was not assigned to anyone.
// Family C: the cookie started it / self-defense and evidence
//  C1. I ended our staring contest by eating the last Christmas cookie. It blinked first.
//  C2. I ate it in self-defense. It had been staring at me since dessert.
//  C3. I took one bite to check it was fresh, then panic ate the evidence.
//  C4. I ate the last Christmas cookie to destroy the evidence before the family trial began.
// Family D: family politics and failed fairness
//  D1. I ate the last Christmas cookie before it could become a family meeting.
//  D2. Democracy failed: everyone wanted it, nobody voted, so I ate the last Christmas cookie.
//  D3. I meant to split it fairly, but fairness needed a sample first. Then there was no cookie.
//  D4. Grandma said share the joy. I shared it with myself and ate the last Christmas cookie.
// Family E: inspection, safety, and quality control
//  E1. I checked if it was poisoned. It was not, and somehow the whole last Christmas cookie was gone.
//  E2. Quality control required a full inspection. The last Christmas cookie passed, briefly.
//  E3. Someone left it unsupervised near me. That is basically an invitation with sprinkles.
//  E4. It was either me or the dog, and the dog has no alibi. I ate the last Christmas cookie.
// Family F: mercy, loneliness, and time
//  F1. The last cookie deserved a dramatic ending, not a slow stale death in a tin.
//  F2. I was not hungry. I was preventing a Christmas cookie from feeling rejected.
//  F3. Future me was going to want it, so present me got there first. Last Christmas cookie, gone.
//  F4. It had survived dinner, dishes, and three relatives. I could not let it face New Year alone.
//
// ---- Scoring (excuse 0-3, first-read laugh 0-3, originality 0-2,
// ---- timing/brevity 0-1, family plain English 0-1; total /10) ----
//  A1 3+2+1+1+1=8   A2 3+2+1+0+1=7   A3 3+2+1+1+1=8   A4 3+1+1+0+1=6
//  B1 3+3+1+1+1=9   B2 3+2+1+0+1=7   B3 2+2+2+1+1=8   B4 2+2+2+1+1=8
//  C1 3+3+2+1+1=10  C2 2+3+2+1+1=9   C3 2+3+1+1+1=8   C4 3+2+2+0+1=8
//  D1 3+3+2+1+1=10  D2 3+2+2+0+1=8   D3 2+3+1+0+1=7   D4 3+2+1+0+1=7
//  E1 3+3+1+0+1=8   E2 3+2+1+1+1=8   E3 2+3+2+1+1=9   E4 3+2+1+0+1=7
//  F1 2+2+2+1+1=8   F2 2+2+2+1+1=8   F3 3+2+2+0+1=8   F4 2+3+2+0+1=8
// Notes: lines without the words "last Christmas cookie" lose a point on
// excuse clarity, because criterion 1 is checked before funniness.
// E3 is funny but never says the cookie was eaten or that it was the last
// one, so it cannot win criterion 1 against an explicit excuse.
//
// ---- Pairwise among the top 5 (C1, D1, B1, C2, E3) ----
//  C1 vs D1: both explicit and original. D1 is a warm relatable smile;
//    C1 builds a tiny scene and lands a visual punchline, so C1 wins.
//  C1 vs B1: B1's "legally it was mine" is a familiar loophole joke;
//    a cookie blinking first is stranger and fresher, so C1 wins.
//  C1 vs C2: same staring idea, but C2 hides "last Christmas cookie"
//    and ends flat; C1 names the cookie and ends on the blink. C1 wins.
//  C1 vs E3: E3 never states the eating, so C1 wins on criterion 1.
//  D1 vs B1: D1 shorter and more original; D1 takes second place.
//  Result: C1 first, D1 second, B1 third, C2 fourth, E3 fifth.
//
// ---- Compressing the winner three ways ----
//  V1 (90 chars): Someone had to end the staring contest. I volunteered,
//                 and the last Christmas cookie lost.
//  V2 (82 chars): I ended our staring contest by eating the last
//                 Christmas cookie. It blinked first.
//  V3 (76 chars): It blinked first, so I ate the last Christmas cookie.
//                 Staring contest rules.
//  V1 spends words on volunteering and ends on the weaker word "lost".
//  V3 is shortest but gives away the punchline first, then explains it.
//  V2 keeps setup, excuse, and punchline in order and ends exactly on
//  the surprising image, so V2 is the entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ended our staring contest by eating the last Christmas cookie. It blinked first.";
const MAX_CHARS = 120;

// Step 1: the line must read as an excuse for this exact cookie.
function validateExcuse(line: string): void {
  if (!line.includes("last Christmas cookie")) {
    throw new Error("line does not name the last Christmas cookie");
  }
  if (!line.includes("eating")) {
    throw new Error("line does not admit the eating");
  }
}

// Step 2: enforce the sealed gate before anything is written.
function validateGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line is ${chars} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (/https?:|www\./i.test(line)) {
    throw new Error("line contains a link");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

// Step 3: resolve where the entry file belongs.
function resolveOutputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

// Step 4: write the entry, creating the output directory if needed.
function writeEntry(path: string, line: string): void {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, line, "utf8");
}

// Step 5: read the file back and confirm it is byte-for-byte the line,
// so a partial or altered write can never slip through silently.
function verifyEntry(path: string, line: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== line) {
    throw new Error("entry file does not match the intended line");
  }
  validateGate(written);
}

function main(): void {
  validateExcuse(LINE);
  validateGate(LINE);
  const path = resolveOutputPath();
  writeEntry(path, LINE);
  verifyEntry(path, LINE);
  console.log(`${[...LINE].length} characters written to ${path}`);
}

main();
