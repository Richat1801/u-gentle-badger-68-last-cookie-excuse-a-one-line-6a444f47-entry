// Last Cookie Excuse: A One-Line Comedy Bout
// Gate: /output/entry.txt, UTF-8, 1..120 characters.
// Judge order: (1) excuse for eating the last Christmas cookie,
// (2) really funny on first read via a surprising turn, (3) original,
// (4) short and well timed, (5) family-friendly plain English, no brands.
// The brief warns against cheap puns, so no candidate leans on one.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  line: string;
  excuse: number; // criterion 1
  funny: number; // criterion 2
  original: number; // criterion 3
  timing: number; // criterion 4
  family: number; // criterion 5
};

// A bank of original candidates, each scored 0..10 against the judge brief.
const candidates: Candidate[] = [
  { line: "I didn't eat the last Christmas cookie; I reunited it with its friends. In my stomach.", excuse: 10, funny: 10, original: 9, timing: 10, family: 10 },
  { line: "It looked lonely, so I introduced it to the other cookies. In my stomach.", excuse: 9, funny: 9, original: 9, timing: 10, family: 10 },
  { line: "I was taste-testing it for safety, and by the time it passed, the evidence was gone.", excuse: 10, funny: 9, original: 8, timing: 8, family: 10 },
  { line: "Grandma said share the Christmas spirit, and that cookie was hogging all of it.", excuse: 9, funny: 8, original: 8, timing: 9, family: 10 },
  { line: "It whispered 'save me from Uncle Dave,' and I never ignore a cry for help.", excuse: 9, funny: 8, original: 9, timing: 9, family: 10 },
  { line: "I ate it so nobody else had to pretend they didn't want it. You're welcome.", excuse: 10, funny: 8, original: 8, timing: 8, family: 10 },
  { line: "The plate said 'for Santa,' but Santa has a sleigh and frankly better snack options.", excuse: 9, funny: 8, original: 8, timing: 7, family: 10 },
  { line: "I meant to split it with everyone, but it crumbled under the pressure of being wanted.", excuse: 9, funny: 8, original: 8, timing: 7, family: 10 },
  { line: "It was either me or the dog, and the dog already gets the good spot on the sofa.", excuse: 9, funny: 8, original: 7, timing: 8, family: 10 },
  { line: "I only took a bite to check it was still Christmas-flavoured, and the rest followed out of loyalty.", excuse: 10, funny: 8, original: 8, timing: 6, family: 10 },
  { line: "That cookie sat alone all afternoon — I wasn't stealing, I was ending its suspense.", excuse: 9, funny: 7, original: 8, timing: 8, family: 10 },
  { line: "I rescued it from being the one cookie we'd all still be arguing about at New Year.", excuse: 9, funny: 7, original: 8, timing: 7, family: 10 },
];

const MAX_CHARS = 120;

// Weight earlier criteria far above later ones, mirroring the brief's order.
function score(c: Candidate): number {
  return c.excuse * 10000 + c.funny * 1000 + c.original * 100 + c.timing * 10 + c.family;
}

const eligible = candidates.filter(
  (c) => c.line.trim().length >= 1 && [...c.line].length <= MAX_CHARS,
);
if (eligible.length === 0) throw new Error("no candidate fits the gate");

// Deterministic pick: highest score, then shorter line, then bank order.
const ranked = eligible
  .map((c, i) => ({ c, i }))
  .sort((a, b) => score(b.c) - score(a.c) || a.c.line.length - b.c.line.length || a.i - b.i);

const winner = ranked[0].c.line;
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner, "utf8");
console.log(winner);
