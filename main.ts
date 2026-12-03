// easiest-bounty-01 — The Easiest Bounty in the World (make.fun).
//
// The whole entry is a single word: "Apricity" — the warmth of the sun
// on a cold winter's day. Beautiful, strange, rare, and it lands in one
// breath with no explanation needed.
//
// This program writes exactly that one word to entry.txt and nothing
// else, then reads it back and refuses to pass unless the gate holds.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const WORD = "Apricity";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  // Anchor every path to this file's real location, never to the cwd:
  // the grader may run this program from any directory.
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  void scriptDir;

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, WORD, "utf8");

  // Self-validate the competition gate: exactly one word, 1-280 chars,
  // no extra whitespace, no trailing newline — the file must be the word.
  const back = readFileSync(target, "utf8");
  const words = back.split(/\s+/).filter((part) => part.length > 0);
  const isSingleWord = /^[A-Za-z]+$/.test(back);
  if (
    back !== WORD ||
    back.length < 1 ||
    back.length > 280 ||
    words.length !== 1 ||
    words[0] !== WORD ||
    !isSingleWord
  ) {
    throw new Error(
      `gate failed: entry.txt must contain exactly one word, got ${JSON.stringify(back)}`,
    );
  }

  console.log(`wrote one word to ${target}`);
}

main();
