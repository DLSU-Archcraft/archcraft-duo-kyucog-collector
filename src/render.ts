import type { JsPsych } from "jspsych";
import HtmlButtonResponsePlugin from "@jspsych/plugin-html-button-response";
import HtmlSliderResponsePlugin from "@jspsych/plugin-html-slider-response";
import SurveyTextPlugin from "@jspsych/plugin-survey-text";
import type { TrialSpec } from "./plan";
import { fnv1a } from "./rng";

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/** Escape, then allow **bold** only. */
export function toHtml(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

export interface RenderHooks {
  continueLabel: string;
  /** Called when the final screen (a screen with no choices) loads. */
  onTerminal: () => void;
}

/** Turn plan specs into jsPsych trials. No back navigation exists in any of these plugins (I-NO-BACK). */
export function renderPlan(jsPsych: JsPsych, plan: TrialSpec[], hooks: RenderHooks) {
  return plan.map((spec, i) => {
    const data = {
      block: spec.block,
      slot: spec.slot,
      item_id: spec.item_id,
      item_role: spec.item_role,
      plan_index: i,
      stimulus_text_hash: fnv1a(spec.text + (spec.prompt ?? "")),
      choices_shown: spec.choices ?? null,
    };
    const stimulus = `<div class="item">${toHtml(spec.text)}</div>`;
    // Lets jsPsych.simulate() target trials by role, e.g. { v10_consent: { data: { response: 0 } } }.
    const simulation_options = spec.item_role;
    switch (spec.kind) {
      case "screen":
      case "choice": {
        const terminal = spec.kind === "screen" && (spec.choices?.length ?? 0) === 0;
        return {
          type: HtmlButtonResponsePlugin,
          stimulus,
          choices: spec.choices ?? [],
          data,
          simulation_options,
          on_load: terminal ? hooks.onTerminal : undefined,
          on_finish: (d: { response: number | null }) => {
            if (spec.abortOnChoice !== undefined && d.response === spec.abortOnChoice) {
              jsPsych.abortExperiment(""); // TODO(ethics): text shown after declining consent
            }
          },
        };
      }
      case "slider":
        return {
          type: HtmlSliderResponsePlugin,
          stimulus,
          min: spec.slider!.min,
          max: spec.slider!.max,
          slider_start: spec.slider!.start,
          labels: [String(spec.slider!.min), String(spec.slider!.max)],
          require_movement: true,
          button_label: hooks.continueLabel,
          data: { ...data, slider_start: spec.slider!.start },
          simulation_options,
        };
      case "text_entry":
        return {
          type: SurveyTextPlugin,
          questions: [{ prompt: toHtml(spec.text), name: "value", required: true }],
          button_label: hooks.continueLabel,
          data,
          simulation_options,
        };
    }
  });
}
