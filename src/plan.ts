/**
 * A browser-free description of every trial. The invariant tests run on this (HANDOFF §7.2);
 * render.ts turns it into jsPsych trials.
 */
export type TrialKind = "screen" | "choice" | "slider" | "text_entry";

export interface TrialSpec {
  kind: TrialKind;
  block: string; // e.g. "V1.4"
  slot: string; // e.g. "B2"
  item_id: string;
  item_role: string; // e.g. "zeno_clue", "zeno_rating", "zeno_filler"
  /** Exact participant-facing text. Light markdown: **bold** only. */
  text: string;
  /** Second line (e.g. the question under a clue). */
  prompt?: string;
  choices?: string[];
  slider?: { min: number; max: number; start: number };
  /** True when the trial collects a judgment (one item per screen, I-ONE-ITEM). */
  judgment: boolean;
  /** Abort the session when this choice index is picked (consent decline). */
  abortOnChoice?: number;
}
