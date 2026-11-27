// @vitest-environment jsdom
import { initJsPsych } from "jspsych";
import { describe, expect, it } from "vitest";
import { generateAssignments } from "../../src/assignment";
import { EXPORT_COLUMNS, toRows, type SessionContext } from "../../src/export";
import { renderPlan } from "../../src/render";
import { stimuli } from "../../src/stimuli";
import { buildPlan } from "../../src/timeline";
import { ZENO_SCHEDULES } from "../../src/conditions";

// HANDOFF §7.4: simulate headless for every Zeno schedule, then check the export schema.
describe.each(ZENO_SCHEDULES)("simulated session, schedule %s", (schedule) => {
  it("produces schema-complete rows with integer rt_ms", async () => {
    const a = { ...generateAssignments(5, 18, (i) => `t${i}`).find((r) => r.zeno_schedule === schedule)! };
    document.body.innerHTML = `<div id="app"></div>`;
    const jsPsych = initJsPsych({ display_element: document.getElementById("app")! });
    const plan = buildPlan(stimuli, a, { debriefEnabled: false });
    // Drop the terminal screen: it has no response and waits forever by design.
    const timeline = renderPlan(jsPsych, plan.slice(0, -1), { continueLabel: "c", onTerminal: () => {} });
    await jsPsych.simulate(timeline, "data-only", {
      // consent: always agree, so the session isn't aborted
      v10_consent: { data: { response: 0 } },
    });

    const ctx: SessionContext = {
      session_id: "s", assignment: a, build_version: "test", stimuli_version: "test",
      user_agent: "jsdom", screen_w: 1280, screen_h: 800, run_mode: "dev",
    };
    const rows = toRows(jsPsych.data.get().values(), ctx, new Date(0));
    expect(rows.length).toBe(plan.length - 1);
    for (const r of rows) {
      expect(Object.keys(r).sort()).toEqual([...EXPORT_COLUMNS].sort());
      expect(r.zeno_schedule).toBe(schedule);
      expect(r.rt_ms === null || Number.isInteger(r.rt_ms)).toBe(true);
    }
    const sliders = rows.filter((r) => r.item_role === "zeno_rating");
    expect(sliders.length).toBe({ every: 8, every_4th: 2, end_only: 1 }[schedule]);
    for (const r of sliders) expect(r.slider_start).toBe(stimuli.zeno.rating.slider_start);
    expect(rows.every((r) => r.sgic !== null)).toBe(true);
  });
});
