import {
  AB_ORDERS,
  BLOCK_ORDERS,
  V13_ROUND_ORDERS,
  V16_ORDERS,
  ZENO_SCHEDULES,
  type Assignment,
  type ZenoSchedule,
} from "./conditions";
import { makeRng, randInt, shuffle, type Rng } from "./rng";

/**
 * Balanced generator (HANDOFF §4.2). Rows come in blocks of BLOCK_SIZE = 6 block orders ×
 * 3 Zeno schedules = 18, fully crossed. Within each block the other factors cycle so every
 * level appears equally often (18 is divisible by 2, 3 and 6).
 */
export const BLOCK_SIZE = BLOCK_ORDERS.length * ZENO_SCHEDULES.length;

export function generateAssignments(
  seed: number,
  n: number,
  makeToken: (i: number) => string,
): Assignment[] {
  const rng = makeRng(seed);
  const rows: Assignment[] = [];
  for (let start = 0; rows.length < n; start += BLOCK_SIZE) {
    const crossed = BLOCK_ORDERS.flatMap((b) => ZENO_SCHEDULES.map((z) => [b, z] as const));
    const cells = shuffle(rng, crossed);
    const cycle = <T>(levels: readonly T[]) => {
      const seq = shuffle(rng, Array.from({ length: BLOCK_SIZE }, (_, i) => levels[i % levels.length]));
      return (i: number) => seq[i];
    };
    const v13 = cycle(V13_ROUND_ORDERS);
    const v16 = cycle(V16_ORDERS);
    const qq1 = cycle(AB_ORDERS);
    const ctrl = cycle(AB_ORDERS);
    for (let i = 0; i < BLOCK_SIZE && rows.length < n; i++) {
      const idx = start + i;
      rows.push({
        token: makeToken(idx),
        assignment_id: `A${String(idx + 1).padStart(4, "0")}`,
        assignment_source: "table",
        seed,
        block_order: cells[i][0],
        zeno_schedule: cells[i][1],
        v13_round_order: v13(i),
        v13_item_order_seed: randInt(rng, 2 ** 31),
        v16_order: v16(i),
        qq_order_pair1: qq1(i),
        control_order: ctrl(i),
        v11_word_order_seed: randInt(rng, 2 ** 31),
      });
    }
  }
  return rows;
}

/** Fallback for dev/pilot runs without a token: seeded, with the seed logged (HANDOFF §4.2). */
export function fallbackAssignment(seed: number): Assignment {
  const rng: Rng = makeRng(seed);
  const pick = <T>(xs: readonly T[]) => xs[randInt(rng, xs.length)];
  return {
    token: "",
    assignment_id: `fallback-${seed}`,
    assignment_source: "fallback",
    seed,
    block_order: pick(BLOCK_ORDERS),
    zeno_schedule: pick(ZENO_SCHEDULES),
    v13_round_order: pick(V13_ROUND_ORDERS),
    v13_item_order_seed: randInt(rng, 2 ** 31),
    v16_order: pick(V16_ORDERS),
    qq_order_pair1: pick(AB_ORDERS),
    control_order: pick(AB_ORDERS),
    v11_word_order_seed: randInt(rng, 2 ** 31),
  };
}

// ---- CSV (the table format the research team holds in data/) ----

export const CSV_COLUMNS: (keyof Assignment)[] = [
  "token",
  "assignment_id",
  "assignment_source",
  "seed",
  "block_order",
  "zeno_schedule",
  "v13_round_order",
  "v13_item_order_seed",
  "v16_order",
  "qq_order_pair1",
  "control_order",
  "v11_word_order_seed",
];

export function assignmentsToCsv(rows: Assignment[]): string {
  const lines = [CSV_COLUMNS.join(",")];
  for (const r of rows) lines.push(CSV_COLUMNS.map((c) => String(r[c] ?? "")).join(","));
  return lines.join("\n") + "\n";
}

export function parseAssignmentsCsv(csv: string): Assignment[] {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const cols = header.split(",");
  return lines.filter(Boolean).map((line) => {
    const cells = line.split(",");
    const get = (c: string) => cells[cols.indexOf(c)] ?? "";
    return {
      token: get("token"),
      assignment_id: get("assignment_id"),
      assignment_source: "table",
      seed: get("seed") === "" ? null : Number(get("seed")),
      block_order: get("block_order"),
      zeno_schedule: get("zeno_schedule") as ZenoSchedule,
      v13_round_order: get("v13_round_order"),
      v13_item_order_seed: Number(get("v13_item_order_seed")),
      v16_order: get("v16_order"),
      qq_order_pair1: get("qq_order_pair1"),
      control_order: get("control_order"),
      v11_word_order_seed: Number(get("v11_word_order_seed")),
    };
  });
}

export function lookupToken(table: Assignment[], token: string): Assignment | undefined {
  return table.find((r) => r.token === token);
}
