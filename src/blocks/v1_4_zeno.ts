import type { ZenoSchedule } from "../conditions";
import type { TrialSpec } from "../plan";
import type { Stimuli } from "../stimuli";

/** Which clue numbers (1-based) are followed by a rating; all others get a filler (HANDOFF §2.3). */
export function ratingAfter(schedule: ZenoSchedule, clueNumber: number, total: number): boolean {
  switch (schedule) {
    case "every":
      return true;
    case "every_4th":
      return clueNumber % 4 === 0 || clueNumber === total;
    case "end_only":
      return clueNumber === total;
  }
}

export function v1_4(s: Stimuli, slot: string, schedule: ZenoSchedule): TrialSpec[] {
  const b = "V1.4";
  const z = s.zeno;
  const out: TrialSpec[] = [
    { kind: "screen", block: b, slot, item_id: z.intro.item_id, item_role: "zeno_intro", text: z.intro.text, choices: [s.ui.continue_button.text], judgment: false },
  ];
  z.clues.forEach((clue, i) => {
    const n = i + 1;
    out.push({ kind: "screen", block: b, slot, item_id: clue.item_id, item_role: "zeno_clue", text: clue.text, choices: [s.ui.continue_button.text], judgment: false });
    if (ratingAfter(schedule, n, z.clues.length)) {
      out.push({
        kind: "slider", block: b, slot, item_id: `zeno_rating_${n}`, item_role: "zeno_rating",
        text: z.rating.prompt, slider: { min: z.rating.min, max: z.rating.max, start: z.rating.slider_start }, judgment: true,
      });
    } else {
      out.push({
        kind: "choice", block: b, slot, item_id: `zeno_filler_${n}`, item_role: "zeno_filler",
        text: z.filler.prompt, choices: z.filler.scale.map(String), judgment: true,
      });
    }
  });
  return out;
}
