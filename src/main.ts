import { initJsPsych } from "jspsych";
import "jspsych/css/jspsych.css";
import "./style.css";
import { fallbackAssignment, lookupToken, parseAssignmentsCsv } from "./assignment";
import type { Assignment } from "./conditions";
import { saveRows, toRows, type SessionContext } from "./export";
import { renderPlan, toHtml } from "./render";
import { stimuli } from "./stimuli";
import { buildPlan } from "./timeline";

const RUN_MODES = ["lab", "own_device", "pilot", "dev"] as const;
const MIN_WIDTH = 768; // below this we treat the screen as phone-sized (HANDOFF §4.3)

/** Debrief is a build-time flag, off by default (I-DEBRIEF). */
const DEBRIEF_ENABLED = import.meta.env.VITE_DEBRIEF_ENABLED === "true";

function stop(text: string) {
  document.body.innerHTML = `<main class="stop"><p>${toHtml(text)}</p></main>`;
}

function newSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

async function resolveAssignment(params: URLSearchParams): Promise<Assignment | null> {
  const token = params.get("t");
  if (!token) {
    const seedParam = params.get("seed");
    return fallbackAssignment(seedParam !== null ? Number(seedParam) : newSeed());
  }
  // The research team deploys the table next to the build (never committed; HANDOFF §4.2).
  try {
    const res = await fetch("./assignments.csv", { cache: "no-store" });
    if (!res.ok) return null;
    const row = lookupToken(parseAssignmentsCsv(await res.text()), token);
    return row ?? null;
  } catch {
    return null;
  }
}

async function start() {
  const params = new URLSearchParams(location.search);
  const modeParam = params.get("mode");
  const runMode =
    modeParam && (RUN_MODES as readonly string[]).includes(modeParam)
      ? modeParam
      : import.meta.env.DEV ? "dev" : "lab";

  document.title = stimuli.ui.study_name.text;

  if (__BUILD_DIRTY__ && runMode !== "dev") return stop(stimuli.ui.dirty_build_stop.text);
  if (window.innerWidth < MIN_WIDTH) return stop(stimuli.ui.small_screen_stop.text);

  const assignment = await resolveAssignment(params);
  if (!assignment) return stop(stimuli.ui.token_not_found.text);

  const ctx: SessionContext = {
    session_id: crypto.randomUUID(),
    assignment,
    build_version: __BUILD_VERSION__,
    stimuli_version: __STIMULI_VERSION__,
    user_agent: navigator.userAgent,
    screen_w: screen.width,
    screen_h: screen.height,
    run_mode: runMode,
  };
  const startedAt = new Date();

  const jsPsych = initJsPsych({
    display_element: document.getElementById("app")!,
    on_finish: () => finish(), // reached when consent is declined (abort)
  });

  let saved = false;
  const finish = async () => {
    if (saved) return;
    saved = true;
    const rows = toRows(jsPsych.data.get().values(), ctx, startedAt);
    await saveRows(rows, ctx.session_id);
    if (runMode === "dev") console.table(rows);
  };

  const plan = buildPlan(stimuli, assignment, { debriefEnabled: DEBRIEF_ENABLED });
  const timeline = renderPlan(jsPsych, plan, {
    continueLabel: stimuli.ui.continue_button.text,
    onTerminal: () => void finish(),
  });

  if (runMode === "dev") {
    console.info("[dev] assignment", assignment);
    console.info("[dev] build", ctx.build_version, "stimuli", ctx.stimuli_version);
    // Dev-only click-through: ?simulate=visual (watch it run) or ?simulate=data-only.
    const sim = params.get("simulate");
    if (sim === "visual" || sim === "data-only") {
      await jsPsych.simulate(timeline, sim, { v10_consent: { data: { response: 0 } } });
      return;
    }
  }
  await jsPsych.run(timeline);
}

if (window.jatos) window.jatos.onLoad(() => void start());
else void start();
