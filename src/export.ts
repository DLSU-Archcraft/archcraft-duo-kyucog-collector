import { CONDITION_FIELDS, type Assignment } from "./conditions";

/** Row schema (HANDOFF §6). Long format, one row per trial. */
export const EXPORT_COLUMNS = [
  "sgic", "session_id", "token", "assignment_id", "assignment_source", "seed",
  ...CONDITION_FIELDS,
  "block", "block_position", "slot", "trial_index", "item_id", "item_role",
  "stimulus_text_hash", "response", "response_label", "rt_ms", "rt_null_reason", "slider_start",
  "time_elapsed_ms", "timestamp_iso", "build_version", "stimuli_version",
  "user_agent", "screen_w", "screen_h", "run_mode",
] as const;

export type Row = Record<(typeof EXPORT_COLUMNS)[number], string | number | null>;

export interface SessionContext {
  session_id: string;
  assignment: Assignment;
  build_version: string;
  stimuli_version: string;
  user_agent: string;
  screen_w: number;
  screen_h: number;
  run_mode: string;
}

type RawTrial = Record<string, unknown>;

export function toRows(trials: RawTrial[], ctx: SessionContext, startedAt: Date): Row[] {
  const sgicTrial = trials.find((t) => t.item_role === "v10_sgic");
  const sgic = sgicTrial ? String((sgicTrial.response as { value?: string })?.value ?? "") : null;
  const blockStarts = new Map<string, number>();
  let blockCounter = 0;
  return trials
    .filter((t) => t.item_id !== undefined)
    .map((t) => {
      const block = String(t.block);
      if (!blockStarts.has(block)) blockStarts.set(block, ++blockCounter);
      const rt = t.rt;
      const { response, label } = normaliseResponse(t);
      const elapsed = Number(t.time_elapsed ?? 0);
      const a = ctx.assignment;
      const row: Row = {
        sgic,
        session_id: ctx.session_id,
        token: a.token,
        assignment_id: a.assignment_id,
        assignment_source: a.assignment_source,
        seed: a.seed,
        block_order: a.block_order,
        zeno_schedule: a.zeno_schedule,
        v13_round_order: a.v13_round_order,
        v13_item_order_seed: a.v13_item_order_seed,
        v16_order: a.v16_order,
        qq_order_pair1: a.qq_order_pair1,
        control_order: a.control_order,
        v11_word_order_seed: a.v11_word_order_seed,
        block,
        block_position: blockStarts.get(block)!,
        slot: String(t.slot),
        trial_index: Number(t.trial_index),
        item_id: String(t.item_id),
        item_role: String(t.item_role),
        stimulus_text_hash: String(t.stimulus_text_hash),
        response,
        response_label: label,
        rt_ms: typeof rt === "number" ? Math.round(rt) : null,
        rt_null_reason: typeof rt === "number" ? null : "no_rt_recorded",
        slider_start: (t.slider_start as number | undefined) ?? null,
        time_elapsed_ms: elapsed,
        timestamp_iso: new Date(startedAt.getTime() + elapsed).toISOString(),
        build_version: ctx.build_version,
        stimuli_version: ctx.stimuli_version,
        user_agent: ctx.user_agent,
        screen_w: ctx.screen_w,
        screen_h: ctx.screen_h,
        run_mode: ctx.run_mode,
      };
      return row;
    });
}

function normaliseResponse(t: RawTrial): { response: string | number | null; label: string | null } {
  const r = t.response;
  if (r === null || r === undefined) return { response: null, label: null };
  if (typeof r === "object") {
    // survey-text: { value: "..." }
    const v = (r as Record<string, unknown>).value;
    return { response: String(v ?? ""), label: String(v ?? "") };
  }
  const choices = t.choices_shown as string[] | null;
  if (typeof r === "number" && choices) return { response: r, label: choices[r] ?? null };
  return { response: r as number | string, label: String(r) };
}

export function rowsToCsv(rows: Row[]): string {
  const esc = (v: unknown) => {
    if (v === null || v === undefined) return "";
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [EXPORT_COLUMNS.join(","), ...rows.map((r) => EXPORT_COLUMNS.map((c) => esc(r[c])).join(","))].join("\n") + "\n";
}

/** Save: JATOS when present, otherwise a local download, plus a localStorage copy (HANDOFF §4.3). */
export async function saveRows(rows: Row[], sessionId: string): Promise<void> {
  const json = JSON.stringify(rows);
  try {
    localStorage.setItem(`v1_session_${sessionId}`, json);
  } catch {
    /* storage may be blocked; the download/JATOS path still runs */
  }
  if (window.jatos) {
    await window.jatos.submitResultData(json);
    return;
  }
  download(`v1_${sessionId}.csv`, rowsToCsv(rows), "text/csv");
  download(`v1_${sessionId}.json`, json, "application/json");
}

function download(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
