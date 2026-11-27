import { describe, expect, it } from "vitest";
import {
  assignmentsToCsv, BLOCK_SIZE, fallbackAssignment, generateAssignments, lookupToken, parseAssignmentsCsv,
} from "../../src/assignment";
import { AB_ORDERS, BLOCK_ORDERS, V13_ROUND_ORDERS, V16_ORDERS, ZENO_SCHEDULES } from "../../src/conditions";

const tok = (i: number) => `tok${i}`;

describe("assignment generator", () => {
  it("is deterministic for a seed", () => {
    expect(generateAssignments(7, 40, tok)).toEqual(generateAssignments(7, 40, tok));
    expect(generateAssignments(7, 40, tok)).not.toEqual(generateAssignments(8, 40, tok));
  });

  it("balances every factor within each block of rows", () => {
    const rows = generateAssignments(123, BLOCK_SIZE * 3, tok);
    const factors = {
      block_order: BLOCK_ORDERS, zeno_schedule: ZENO_SCHEDULES, v13_round_order: V13_ROUND_ORDERS,
      v16_order: V16_ORDERS, qq_order_pair1: AB_ORDERS, control_order: AB_ORDERS,
    } as const;
    for (let b = 0; b < 3; b++) {
      const block = rows.slice(b * BLOCK_SIZE, (b + 1) * BLOCK_SIZE);
      for (const [field, levels] of Object.entries(factors)) {
        const counts = levels.map((l) => block.filter((r) => r[field as keyof typeof r] === l).length);
        expect(Math.max(...counts) - Math.min(...counts), field).toBeLessThanOrEqual(1);
      }
      // block_order × zeno_schedule fully crossed
      const cells = new Set(block.map((r) => `${r.block_order}|${r.zeno_schedule}`));
      expect(cells.size).toBe(BLOCK_SIZE);
    }
  });

  it("round-trips through CSV and finds rows by token", () => {
    const rows = generateAssignments(1, 20, tok);
    const parsed = parseAssignmentsCsv(assignmentsToCsv(rows));
    expect(parsed).toEqual(rows);
    expect(lookupToken(parsed, "tok5")?.assignment_id).toBe("A0006");
    expect(lookupToken(parsed, "nope")).toBeUndefined();
  });

  it("seeded fallback is deterministic and marked as fallback", () => {
    expect(fallbackAssignment(42)).toEqual(fallbackAssignment(42));
    expect(fallbackAssignment(42).assignment_source).toBe("fallback");
    expect(fallbackAssignment(42).seed).toBe(42);
  });
});
