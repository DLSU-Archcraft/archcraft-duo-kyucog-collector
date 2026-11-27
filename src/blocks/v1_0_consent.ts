import type { TrialSpec } from "../plan";
import type { Stimuli } from "../stimuli";

/** V1.0 stub (HANDOFF §2): privacy notice, consent, SGIC, grade-neutrality. Background items: TODO. */
export function v1_0(s: Stimuli, slot: string): TrialSpec[] {
  const b = "V1.0";
  const c = s.ui.continue_button.text;
  return [
    { kind: "screen", block: b, slot, item_id: s.v10.privacy_notice.item_id, item_role: "v10_notice", text: s.v10.privacy_notice.text, choices: [c], judgment: false },
    { kind: "choice", block: b, slot, item_id: s.v10.consent.item_id, item_role: "v10_consent", text: s.v10.consent.text, choices: s.v10.consent.options, judgment: true, abortOnChoice: 1 },
    { kind: "text_entry", block: b, slot, item_id: s.v10.sgic.item_id, item_role: "v10_sgic", text: s.v10.sgic.prompt, judgment: true },
    { kind: "screen", block: b, slot, item_id: s.v10.grade_neutrality.item_id, item_role: "v10_grade_neutrality", text: s.v10.grade_neutrality.text, choices: [c], judgment: false },
    // TODO(research): course year + prior digital-logic exposure items (HANDOFF §2 V1.0).
  ];
}
