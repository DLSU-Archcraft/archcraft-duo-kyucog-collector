import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { generateAssignments } from "../../src/assignment";
import { BLOCK_ORDERS, ZENO_SCHEDULES } from "../../src/conditions";
import { stimuli } from "../../src/stimuli";
import { buildPlan } from "../../src/timeline";
import { lintDir } from "../../scripts/lint-words";

// Every block_order × zeno_schedule combination (the factors the M0 timeline uses).
const rows = generateAssignments(99, BLOCK_ORDERS.length * ZENO_SCHEDULES.length, (i) => `t${i}`);
const plans = rows.map((a) => ({ a, plan: buildPlan(stimuli, a, { debriefEnabled: false }) }));

describe("timeline invariants (HANDOFF §3)", () => {
  it("I-ORDER: V1.0 first, V1.7 last, B-slots follow block_order", () => {
    for (const { a, plan } of plans) {
      expect(plan[0].block).toBe("V1.0");
      expect(plan.at(-1)!.block).toBe("V1.7");
      const implemented = new Set(stimuli.layout.implemented_blocks);
      const expected = a.block_order.split(">").filter((b) => implemented.has(b));
      const seen = [...new Set(plan.map((t) => t.block))].filter((b) => b !== "V1.0" && b !== "V1.7");
      expect(seen).toEqual(expected);
    }
  });

  it("I-ZENO: same 8 clues in order; 8/2/1 ratings; one filler per skipped rating", () => {
    const expectedRatings = { every: 8, every_4th: 2, end_only: 1 } as const;
    for (const { a, plan } of plans) {
      const z = plan.filter((t) => t.block === "V1.4");
      const clues = z.filter((t) => t.item_role === "zeno_clue").map((t) => t.item_id);
      expect(clues).toEqual(stimuli.zeno.clues.map((c) => c.item_id));
      const ratings = z.filter((t) => t.item_role === "zeno_rating").length;
      const fillers = z.filter((t) => t.item_role === "zeno_filler").length;
      expect(ratings).toBe(expectedRatings[a.zeno_schedule]);
      expect(ratings + fillers).toBe(8);
      // each clue is followed immediately by exactly one rating-or-filler
      z.forEach((t, i) => {
        if (t.item_role === "zeno_clue") expect(["zeno_rating", "zeno_filler"]).toContain(z[i + 1].item_role);
      });
      // last clue is always rated
      expect(z.at(-1)!.item_role).toBe("zeno_rating");
    }
  });

  it("I-ONE-ITEM: every judgment trial shows one item with a unique item_id", () => {
    for (const { plan } of plans) {
      const ids = plan.map((t) => t.item_id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const t of plan.filter((t) => t.judgment)) expect(t.text.length).toBeGreaterThan(0);
    }
  });

  it("I-DEBRIEF: closing screen is not the debrief while the flag is off", () => {
    for (const { plan } of plans) expect(plan.at(-1)!.item_id).toBe(stimuli.v17.closing.item_id);
  });

  it("I-WORDS: stimuli contain no banned words", () => {
    expect(lintDir("stimuli")).toEqual([]);
  });

  it("I-ASSIGNED: no Math.random() in src/", () => {
    const walk = (d: string): string[] =>
      readdirSync(d, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)],
      );
    for (const f of walk("src")) expect(readFileSync(f, "utf8"), f).not.toMatch(/Math\.random\s*\(/);
  });
});
