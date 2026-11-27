/**
 * Writes a balanced assignment table to data/assignments.csv (gitignored; HANDOFF §4.2).
 * Usage: npx tsx scripts/make-assignments.ts --seed 20261205 --n 120
 */
import { randomBytes } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { assignmentsToCsv, BLOCK_SIZE, generateAssignments } from "../src/assignment";

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const seed = Number(arg("seed"));
const n = Number(arg("n") ?? BLOCK_SIZE * 7);
if (!Number.isFinite(seed)) {
  console.error("--seed <int> is required");
  process.exit(1);
}

// Tokens are unguessable (crypto), and are not conditions, so they don't need the seed.
const rows = generateAssignments(seed, n, () => randomBytes(9).toString("base64url"));
mkdirSync("data", { recursive: true });
writeFileSync("data/assignments.csv", assignmentsToCsv(rows));
console.log(`wrote data/assignments.csv: ${rows.length} rows (blocks of ${BLOCK_SIZE}), seed ${seed}`);
