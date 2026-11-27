/** Typed access to stimuli/*.yaml. Content lives in YAML; code never holds wording (HANDOFF §4.1). */
import uiRaw from "../stimuli/ui.yaml";
import v10Raw from "../stimuli/v1_0_consent.yaml";
import zenoRaw from "../stimuli/v1_4_zeno.yaml";
import v17Raw from "../stimuli/v1_7_close.yaml";
import layoutRaw from "../stimuli/layout.yaml";

interface Text { text: string; source?: string }
interface Item extends Text { item_id: string }

export interface UiStimuli {
  study_name: Text;
  continue_button: Text;
  small_screen_stop: Text;
  dirty_build_stop: Text;
  token_not_found: Text;
}
export interface ConsentStimuli {
  privacy_notice: Item;
  consent: Item & { options: [string, string] };
  sgic: { item_id: string; prompt: string };
  grade_neutrality: Item;
}
export interface ZenoStimuli {
  intro: Item;
  rating: { prompt: string; min: number; max: number; slider_start: number };
  filler: { prompt: string; scale: number[] };
  clues: { item_id: string; text: string; lean: string }[];
}
export interface CloseStimuli {
  attention_check: Item;
  closing: Item;
  debrief: Item;
}
export interface Layout {
  slots: { slot: string; implemented: boolean }[];
  counterbalanced_blocks: string[];
  implemented_blocks: string[];
}

export interface Stimuli {
  ui: UiStimuli;
  v10: ConsentStimuli;
  zeno: ZenoStimuli;
  v17: CloseStimuli;
  layout: Layout;
}

export const stimuli: Stimuli = {
  ui: uiRaw as UiStimuli,
  v10: v10Raw as ConsentStimuli,
  zeno: zenoRaw as ZenoStimuli,
  v17: v17Raw as CloseStimuli,
  layout: layoutRaw as Layout,
};
