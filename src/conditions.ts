import { permutations } from "./rng";

/** Condition levels (HANDOFF §2, §4.2). */
export const COUNTERBALANCED_BLOCKS = ["V1.2", "V1.4", "V1.5"] as const;
export const BLOCK_ORDERS = permutations(COUNTERBALANCED_BLOCKS).map((p) => p.join(">"));
export const ZENO_SCHEDULES = ["every", "every_4th", "end_only"] as const;
export const V13_ROUND_ORDERS = ["GLC", "LGC", "CGL"] as const;
export const V16_ORDERS = permutations(["pass", "fail", "not_yet_run"]).map((p) => p.join(">"));
export const AB_ORDERS = ["AB", "BA"] as const;

export type ZenoSchedule = (typeof ZENO_SCHEDULES)[number];

/** One row of the assignment table. Every field is written onto every data row. */
export interface Assignment {
  token: string;
  assignment_id: string;
  assignment_source: "table" | "fallback";
  seed: number | null;
  block_order: string; // e.g. "V1.4>V1.2>V1.5"
  zeno_schedule: ZenoSchedule;
  v13_round_order: string;
  v13_item_order_seed: number;
  v16_order: string;
  qq_order_pair1: string;
  control_order: string;
  v11_word_order_seed: number;
  // TODO(research): v12_pairing_<compound> fields once the compound list is decided (HANDOFF §10).
}

export const CONDITION_FIELDS = [
  "block_order",
  "zeno_schedule",
  "v13_round_order",
  "v13_item_order_seed",
  "v16_order",
  "qq_order_pair1",
  "control_order",
  "v11_word_order_seed",
] as const satisfies readonly (keyof Assignment)[];
