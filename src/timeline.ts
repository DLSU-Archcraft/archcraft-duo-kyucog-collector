import type { Assignment } from "./conditions";
import type { TrialSpec } from "./plan";
import type { Stimuli } from "./stimuli";
import { v1_0 } from "./blocks/v1_0_consent";
import { v1_4 } from "./blocks/v1_4_zeno";
import { v1_7 } from "./blocks/v1_7_close";

export interface BuildOptions {
  debriefEnabled: boolean;
}

/**
 * Assemble the timeline from the slot layout (stimuli/layout.yaml) and the assignment.
 * B1..B3 take their block from assignment.block_order (HANDOFF §2.1).
 * Unimplemented slots/blocks are skipped in the M0 build.
 */
export function buildPlan(s: Stimuli, a: Assignment, opts: BuildOptions): TrialSpec[] {
  const order = a.block_order.split(">");
  const plan: TrialSpec[] = [];
  for (const { slot, implemented } of s.layout.slots) {
    if (!implemented) continue;
    const block = /^B(\d)$/.test(slot) ? order[Number(slot.slice(1)) - 1] : slot;
    plan.push(...blockTrials(s, block, slot, a, opts));
  }
  return plan;
}

function blockTrials(s: Stimuli, block: string, slot: string, a: Assignment, opts: BuildOptions): TrialSpec[] {
  switch (block) {
    case "V1.0":
      return v1_0(s, slot);
    case "V1.4":
      return v1_4(s, slot, a.zeno_schedule);
    case "V1.7":
      return v1_7(s, slot, opts.debriefEnabled);
    default:
      return []; // TODO: V1.1, V1.2, V1.3 rounds, V1.5, V1.6 (milestone M1)
  }
}
