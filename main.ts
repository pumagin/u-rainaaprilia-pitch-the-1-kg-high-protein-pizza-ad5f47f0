// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch (1-600 chars) to /output/entry.txt.
// Deterministic: no network, no model call, no randomness.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 130 grams of protein, zero apology: a crust of " +
  "300 grams of Greek yogurt and 300 grams of flour that bakes crisp in " +
  "any home oven, topped with 150 grams of chicken breast, 120 grams of " +
  "low-fat mozzarella, and a tomato sauce that actually tastes like " +
  "tomatoes. Mix, top, bake at 220°C for 18 minutes — and out comes a " +
  "whole kilo of real pizza, golden and cheesy, heavy enough to be dinner " +
  "and tomorrow's lunch. This isn't diet food pretending to be pizza. " +
  "It's pizza that happens to carry a gym's worth of protein.";

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  // The grader mounts /output as a volume: never remove the directory
  // itself, only its contents.
  for (const name of readdirSync(out)) {
    rmSync(join(out, name), { recursive: true, force: true });
  }
  const text = PITCH.trim() + "\n";
  const chars = [...text.trim()].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`pitch must be 1-600 characters, got ${chars}`);
  }
  writeFileSync(join(out, "entry.txt"), text, "utf8");
  // Read the file back: a sandbox that silently mangles the write must
  // fail loudly here instead of submitting a corrupted entry.
  const roundTrip = readFileSync(join(out, "entry.txt"), "utf8");
  if (roundTrip !== text) {
    throw new Error("entry.txt did not round-trip byte-for-byte");
  }
  console.log(`wrote ${chars} characters to ${join(out, "entry.txt")}`);
}

main();
