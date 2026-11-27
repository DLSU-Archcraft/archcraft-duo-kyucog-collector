# ArchCraft Duo — Kyucog collector

jsPsych build for the **V1 volunteer session** of the ArchCraft 2.0 study.
The spec is [`HANDOFF.md`](HANDOFF.md). Its sources are in [`handoff/jspsych-v1/`](handoff/jspsych-v1/),
which is read-only (see its README). Agent rules are in [`AGENTS.md`](AGENTS.md).

## Status: M0 foundations

| Done | Not yet |
| --- | --- |
| Vite + TypeScript + jsPsych 8, pinned versions | V1.1, V1.2, V1.3 rounds, V1.5, V1.6 blocks |
| Content in `stimuli/*.yaml`, slot layout as config | Clue-calibration form |
| Assignment generator, token lookup, seeded fallback | V1.0 background items, attention check |
| V1.0 stub, **V1.4 Zeno task (all 3 schedules)**, V1.7 stub | JATOS deployment, Playwright E2E, CI |
| §6 export (CSV + JSON download, localStorage copy, JATOS submit) | `check-images.ts`, codebook |
| Tests for I-ORDER, I-ZENO, I-ONE-ITEM, I-DEBRIEF, I-WORDS, I-ASSIGNED; simulated export | Real wording: everything marked `TODO(...)` |

Participant-facing text that HANDOFF.md doesn't supply yet is shown as a visible
`TODO(research)` / `TODO(ethics)` placeholder. The research team fills these in, not developers.

## Quick start

```sh
npm install
npm run dev            # http://localhost:5173/?seed=1
npm test               # vitest (unit + invariants + simulation) + word lint
npm run build          # static site in dist/
npm run checksums      # verify the handoff snapshot hasn't drifted
```

### URL parameters

| Param | Meaning |
| --- | --- |
| `t=<token>` | Look up the assignment row in `./assignments.csv` deployed next to the build |
| `seed=<int>` | No token: use the seeded fallback (`assignment_source=fallback`) |
| `mode=lab\|own_device\|pilot\|dev` | Logged as `run_mode`. Defaults to `dev` under `npm run dev` and `lab` in a build |
| `simulate=visual\|data-only` | Dev only: jsPsych auto-click-through |

A build from a working tree with uncommitted changes won't start a session unless `mode=dev` (I-BUILD).
The debrief is only shown when built with `VITE_DEBRIEF_ENABLED=true` (I-DEBRIEF).

### Assignment table

```sh
npx tsx scripts/make-assignments.ts --seed 20261205 --n 126   # → data/assignments.csv (gitignored)
```

Rows come in balanced blocks of 18 (6 block orders × 3 Zeno schedules, fully crossed). The
other factors are balanced within each block.

## Layout

```text
src/
  main.ts          boot: run mode, guards, assignment, jsPsych run, save
  timeline.ts      slot layout + assignment → plan (browser-free, testable)
  plan.ts          TrialSpec type
  blocks/          one file per block
  render.ts        plan → jsPsych trials
  assignment.ts    generator, CSV, token lookup, seeded fallback
  export.ts        §6 row schema, CSV, download/JATOS
  rng.ts           seeded PRNG, hashes
stimuli/           *.yaml content (research-owned) + layout.yaml
scripts/           make-assignments.ts, lint-words.ts
tests/             unit/, invariants/, simulation/
```
