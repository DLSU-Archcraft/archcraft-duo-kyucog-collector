/**
 * I-WORDS (HANDOFF §3): no participant-facing string in stimuli/ may contain these words.
 * Scans every string value except `source`, `lean` and `item_id` keys (metadata, not shown).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const BANNED = [
  "quantum", "entanglement", "bias", "experimental", "control group", "the game group",
  "we expect", "redstone", "mesecon", "minecraft", "mineclonia", "luanti", "logisim",
];
const META_KEYS = new Set(["source", "lean", "item_id", "slot"]);

export function findBanned(value: unknown, path = ""): string[] {
  if (typeof value === "string") {
    const lower = value.toLowerCase();
    return BANNED.filter((w) => lower.includes(w)).map((w) => `${path}: "${w}"`);
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => findBanned(v, `${path}[${i}]`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => (META_KEYS.has(k) ? [] : findBanned(v, `${path}.${k}`)));
  }
  return [];
}

export function lintDir(dir: string): string[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml"))
    .flatMap((f) => findBanned(parse(readFileSync(join(dir, f), "utf8")), f));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const hits = lintDir("stimuli");
  if (hits.length) {
    console.error("I-WORDS violations:\n" + hits.join("\n"));
    process.exit(1);
  }
  console.log("lint-words: ok");
}
