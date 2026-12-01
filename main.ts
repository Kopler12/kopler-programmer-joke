import { mkdirSync, writeFileSync } from "node:fs";

// The One-Liner Room: Funniest Programmer Joke.
// One line of programmer comedy, capped at 140 characters. The joke has to
// land fast: a four-hour code review, one comment, and the punchline is
// where that comment sits.
const JOKE =
  "After a four-hour code review, one comment: 'nit: rename this variable' — on line one.";

// The gate: /output/entry.txt must hold 1-140 UTF-8 characters.
const chars = [...JOKE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`joke is ${chars} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
