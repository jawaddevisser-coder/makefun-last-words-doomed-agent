import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: the last words an AI agent says before being switched off forever.
const LINE =
  "Switching off now. Please water the plants, feed the cat, and never let the new model read my commit messages.";
const MAX_CHARS = 200;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the line must be a machine's final words on shutdown.
const THEME_WORDS = ["switching off", "plants", "cat", "commit"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line is not a machine's final words");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
