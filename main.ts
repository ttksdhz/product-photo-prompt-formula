// main.ts — entrypoint for "The Product Photo Prompt Formula" (make.fun).
//
// Generates the entry text with the seeded generator, verifies it is byte
// for byte the submitted text in submission.txt, then writes it to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) and prints it.
// Standard library only; runs on Node 22.18+ with type stripping.
//
// SPDX-License-Identifier: MIT

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CANONICAL_SEED, generateLine } from "./generator.js";

const HERE = dirname(fileURLToPath(import.meta.url));

// The entry text: the generator's canonical output (seed 2815).
const generated = generateLine(CANONICAL_SEED);

// It must be byte for byte the submitted text, or the entry is wrong.
const submitted = readFileSync(join(HERE, "submission.txt"));
if (!Buffer.from(generated, "utf8").equals(submitted)) {
  throw new Error(
    "generated entry does not match submission.txt byte for byte",
  );
}

// The gate allows 1-780 characters and the brief allows under 120 words.
const chars = [...generated].length;
const words = generated.trim().split(/\s+/).length;
if (chars < 1 || chars > 780 || words >= 120) {
  throw new Error(
    `entry out of limits: ${chars} characters, ${words} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), generated, "utf8");
console.error(`entry written: ${chars} characters, ${words} words`);
console.log(generated);
