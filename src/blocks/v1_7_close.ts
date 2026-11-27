import type { TrialSpec } from "../plan";
import type { Stimuli } from "../stimuli";

/** V1.7 (HANDOFF §2, I-DEBRIEF). Debrief only when the flag is on; it is off by default. */
export function v1_7(s: Stimuli, slot: string, debriefEnabled: boolean): TrialSpec[] {
  const b = "V1.7";
  const v = s.v17;
  const out: TrialSpec[] = [
    // TODO(research): attention-check wording and options.
    { kind: "screen", block: b, slot, item_id: v.attention_check.item_id, item_role: "v17_attention", text: v.attention_check.text, choices: [s.ui.continue_button.text], judgment: false },
  ];
  const closing = debriefEnabled ? v.debrief : v.closing;
  out.push({ kind: "screen", block: b, slot, item_id: closing.item_id, item_role: "v17_closing", text: closing.text, judgment: false });
  return out;
}
