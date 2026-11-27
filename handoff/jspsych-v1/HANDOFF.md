# Hand-off: jsPsych build for the V1 volunteer session

**Snapshot:** 2026-11-27, taken from `archcraft-duo-paper` (see `MANIFEST.md`).
**Readers:** developers and coding agents starting the jsPsych repo. Research-team members
reviewing what gets built.
**Deadlines:** pilot on **Dec 5, 2026**, instrument freeze on **Dec 19, 2026**, data collection
during term 2 (Jan 2027 onward; V1 runs mid-term, weeks 6–9).

> **Source of truth.** The specs below are copied from `reference/instruments-outline-v2.md`
> (cited as **OL §x**) and `reference/archcraft-2-proposal-v2.tex`, Part II (cited as **A6**,
> **A7.x**, **A8**). If this file and the reference disagree, the reference wins. Open an
> issue and don't guess. Every item wording here is a **draft**: implement it exactly as written,
> and change it only when the research team says so (§9).

---

## 1. Purpose and scope

The main study (≈400 students, 10 sections) uses Google Forms with pre-built versions. That's
fine for most measures, but it can't log which order a respondent saw, assign conditions at
random, or time single items (OL §1). The **volunteer session (V1)** needs all three, so it is
a custom jsPsych experiment.

**In scope**
- **V1:** one sitting of 25–30 min, blocks V1.0–V1.7 (§2), run with volunteers from *both*
  course arms (A8; target ≈60–120 people).
- **Clue-calibration form (pre-freeze):** a short separate experiment in which 5–8
  non-participant raters score each Zeno clue (OL §4.2, §8 item 9).
- An **assignment generator** that produces balanced condition tables (§4.2).
- An **export** in the schema of §6, plus a codebook.
- **Tests** that prove the invariants of §3 (§7).

**Out of scope** (other tools or teams): main-study forms (Google Forms + Apps Script), the DLCI
(paper), the red/yellow/green module flags, Luanti/Logisim logging, and the statistical
analysis and model fitting (they *consume* this repo's export; §7.4).

## 2. Block specification

Student-facing study name: **"How students make judgments about their own work"** (OL §6).
Every judgment is shown **one item per screen** (needed for per-item RTs).

| Block | Content (draft) | Trial types | Conditions (assigned, logged) | Ref |
|---|---|---|---|---|
| V1.0 | Data-privacy notice; separate consent; SGIC entry; grade-neutrality statement; course year and prior digital-logic exposure | consent page, text entry, choice | — | OL §4, §4.3, §6; A8 |
| V1.1 | Sense-familiarity baseline for *gate, latch, clock, torch, flip-flop, register, bus, state*: "Which meaning comes to mind first?" + familiarity 1–5 for each sense | choice, Likert | word order (random, logged) | OL §4 |
| V1.2 | **Design A.** A priming sentence for each word of a compound (e.g. "The clock on the classroom wall was five minutes slow." / "The flip-flop changes state on the rising edge."), then a new compound ("clock latch") with four interpretations that cross the two senses. 4–6 compounds | text screen, 4-option choice | prime pairing per compound (one of 4; one pairing per compound per person) | OL §4 |
| V1.3 | **Concept combination.** ~6 pictures with neutral labels (torch block, pull switch, delay block, AND-gate symbol, LED, …). Three rounds: membership Yes/No + typicality 1–7 as "game block" (G), "logic element" (L), "game-block logic element" (C). Then a familiarity rating (1–5) for each picture, then the reading question (below) | image + choice, Likert | round order **GLC / LGC / CGL**; item order within a round | OL §4.1 |
| V1.4 | **Controlled Zeno task.** A debugging case with 8 weak-evidence clues, shown one at a time (table below) | text, slider 0–100, Likert 1–7 | schedule: **every clue / every 4th / end only** | OL §4.2 |
| V1.5 | **Primary QQ test.** 2–3 binary pairs (e.g. "Is your group's design efficient?" / "Is your group's design easy to understand?") + a compatible control pair. One pair is pre-registered as primary (open decision, §10) | choice | order within each pair (AB/BA) | OL §4, §4.3 |
| V1.6 | **Full disjunction, within-subject.** The same choice under *pass*, *fail* and *not yet run*, spaced apart by other blocks | choice | order of the three versions (open decision, §10) | OL §4, OL §3 I7 |
| V1.7 | Attention check; closing screen. A full debrief **only after all sessions have ended** | choice, text | — | OL §4 |

**Session order (OL §4):** V1.1 first, then V1.2–V1.6 in counterbalanced order (logged), with
V1.7 last.

### 2.1 Interleaving rule (needs research-team sign-off)
OL §4 counterbalances V1.2–V1.6 as blocks. But OL §4.1 needs the three V1.3 rounds "separated by
other blocks", and OL §4 needs the V1.6 items "spaced by other blocks". So V1.3 and V1.6 can't
each be one contiguous block. **Proposed default:** counterbalance the *contiguous* blocks
**V1.2, V1.4, V1.5** (6 orders), and put the V1.3 rounds (R1–R3) and V1.6 items (D1–D3) in the
gaps:

```
V1.0 → V1.1 → R1 → [B1] → R2 → D1 → [B2] → R3 → D2 → [B3] → D3 → V1.3 familiarity + reading question → V1.7
```
where B1–B3 is the assigned order of V1.2/V1.4/V1.5. The rule: no two rounds are adjacent, no two
D items are adjacent, and the reading question comes after all three rounds (it mentions the
combined label). Implement the slot layout as **config**, not hard-coded, so the team can
change it.

### 2.2 V1.3 details (OL §4.1)
- Screen: *[picture]* "Is this a **game block**?" ○ Yes ○ No · "How typical is it of a game
  block?" 1 (very atypical) … 7 (very typical). Membership and typicality go on **separate
  screens** (one item per screen) and are saved as separate outcomes.
- Reading question: "When you saw 'game-block logic element', did you read it as (a) something
  that is both a game block and a logic element, or (b) a kind of thing of its own?"
- Pictures: same pixel size, background and label style. The format (voxel vs schematic) is
  coded as an item covariate in the stimulus file. At least two Logisim-native items (AND-gate
  symbol, LED).

### 2.3 V1.4 details (OL §4.2)
Intro: "A group says their circuit is a 2-input XOR. You'll see 8 notes from a test session,
one at a time. The test bench is old: **any single reading may be wrong.**"

| # | Clue (draft) | Lean (draft; set by calibration) |
|---|---|---|
| 1 | Inputs 0,0 → output 0 (expected 0). | Working (weak) |
| 2 | The output took noticeably longer than usual to settle. | Faulty (weak) |
| 3 | Inputs 1,1 → output 1 (expected 0). The tester notes the probe was loose. | Faulty (moderate, caveated) |
| 4 | Re-run of 1,1 → output 0. | Working (partly cancels 3) |
| 5 | One wire is drawn very close to another; it's unclear whether they touch. | Faulty (weak) |
| 6 | Inputs 0,1 → output 1 (expected 1). | Working (weak) |
| 7 | A teammate says it "glitched once" yesterday and couldn't repeat it. | Faulty (weak) |
| 8 | Inputs 1,0 → output flickered, then 1. | Faulty (weak) |

| Schedule | After clues 1–3, 5–7 | After clue 4 | After clue 8 |
|---|---|---|---|
| every clue | Rating | Rating | Rating |
| every 4th | Filler | Rating | Rating |
| end only | Filler | Filler | Rating |

- **Rating:** "How likely is it that this circuit is faulty?" slider 0–100. Set
  `require_movement: true` and log the slider's start position.
- **Filler:** "How clearly was that note written?" 1–7. It must take about the same time and
  effort as a rating.
- Clues are identical in all schedules. The lean column is not shown to participants.
- Optional later: a mirrored clue set that leans toward "working" (open decision, §10).

**Clue-calibration form:** each clue on its own, in random order (logged): "If you saw only
this note, how much more or less likely would a fault be?" −3 … +3. Export is in the same schema.

### 2.4 V1.5 details (OL §4, §4.3; A7.5)
- The two questions of a pair are **consecutive, with nothing in between** (no filler,
  instruction or page break with content). Fillers may come before or after a pair.
- Compatible control pair: two yes/no facts whose order can't matter (e.g. "Did you attend last
  week's lab session?" / "Do you mainly use a laptop for this course?"). Adjacent, order
  randomized and logged.

### 2.5 V1.6 details
Choice (draft, from OL §3 I7, v2): "Suppose the autograder has just shown that your circuit
**passes** all test cases. Would you ask a helper or the instructor to look over your circuit
with you before the deadline?" The *fail* and *not yet run* versions differ **only** in the
outcome clause. Yes/No.

## 3. Invariants

Each one must have an automated test (§7) unless it is marked *manual*.

1. **I-ORDER:** V1.0 then V1.1 first, V1.7 last. The order of V1.2/V1.4/V1.5 comes from the
   assignment and is written on every row.
2. **I-QQ-ADJ:** in every generated timeline, the two items of each QQ pair (and the control
   pair) are at consecutive timeline positions.
3. **I-V13-SPACING:** the three V1.3 rounds are never adjacent: at least one other block or
   item sits between them. The reading question comes after all three rounds.
4. **I-V16-SPACING:** the three V1.6 versions are never adjacent.
5. **I-ZENO:** every schedule shows the same 8 clues in the same order. The number of rating
   trials is 8 / 2 / 1. Every skipped rating is replaced by exactly one filler.
6. **I-NO-BACK:** no back navigation (`show_clickable_nav`/`allow_backward` off), and no screen
   shows an earlier answer.
7. **I-ONE-ITEM:** every judgment trial shows one item, so `rt` is per item.
8. **I-RT:** every response row has `rt_ms` as an integer (jsPsych `rt`), or is null with a
   recorded reason (e.g. a timeout).
9. **I-ASSIGNED:** every condition comes from the assignment row (§4.2). No unseeded
   `Math.random()` anywhere. Every row carries `assignment_id` and all condition fields.
10. **I-IDENTITY:** the only identifier collected is the SGIC. No name, email, or student
    number fields. No IP or fingerprinting beyond the browser/screen info listed in §6.
11. **I-WORDS:** no student-facing string has the words: *quantum, entanglement, bias,
    experimental, control group, the game group, we expect, redstone, mesecon, Minecraft,
    Mineclonia, Luanti, Logisim* (OL §0.5, §4.1, §6). Use "the circuit tool you use in this
    course".
12. **I-DEBRIEF:** the purpose-revealing debrief is behind a config flag that is **off** by
    default. While it's off, the closing screen only thanks the participant and says an
    explanation will follow after the study ends.
13. **I-PICTURES** *(manual + script):* all V1.3 images have identical dimensions (script
    check), plus the same background and label style (reviewer check).
14. **I-BUILD:** every row records `build_version` (git commit hash, injected at build). A
    session can't start from a build with uncommitted changes unless `MODE=dev`.

## 4. Architecture (recommended defaults)

These are defaults. Anyone may propose a change by PR with a reason, but invariants can't be
weakened.

### 4.1 Stack
- **jsPsych 8.x** with the official plugins (`html-button-response`, `image-button-response`,
  `html-slider-response`, `survey-likert` or `html-button-response` for single Likert items,
  `survey-text`, `preload`). Pin exact versions in `package.json`.
- **Vite** with TypeScript for the build. **Vitest** for unit tests and **Playwright** for
  browser smoke tests.
- **Content as data.** Wordings, clues, compounds, pictures and the slot layout live in
  `stimuli/*.yaml`, not in code. Each item has a stable `item_id` and a `source` (OL section).
  Non-developers edit YAML. Developers never paste wording into TypeScript.

### 4.2 Assignment (OL principle 3: "randomization is decided by us, not by the form")
- `scripts/make-assignments.ts` (with a seed) writes `assignments.csv`. Each row has a random
  **token**, `assignment_id`, and all condition fields: `block_order`, `v13_round_order`,
  `v13_item_order_seed`, `v12_pairing_<compound>`, `zeno_schedule`, `qq_order_<pair>`,
  `control_order`, `v16_order`, `v11_word_order_seed`.
- Balance: fully cross or Latin-square the between-subject factors, so each level appears
  equally often within every block of N rows. Rows are handed out in sequence.
- The token goes into the session URL (`?t=…`). The table holds **no identities**: the SGIC is
  typed in V1.0 and joins later.
- Fallback when there is no token (dev, pilot): a seeded RNG, with the seed logged and
  `assignment_source = "fallback"`.
- The generated table lives in `data/` (gitignored). The research team holds it.

### 4.3 Hosting and runs
- Target: **JATOS** (self-hosted), with results sent through `jatos.submitResultData`. Not
  final (§10).
- It must also run **locally/offline** (`npm run build` → static folder on a lab laptop). At
  the end it saves a JSON/CSV download, plus a copy in `localStorage` in case the download
  fails.
- Desktop/laptop browsers only. If a phone-sized screen is detected, show a polite stop page.

## 5. Repo layout

```
.
├── HANDOFF.md, README.md        # this file (copied) and a quick start
├── AGENTS.md, CLAUDE.md         # agent rules (Appendix A); CLAUDE.md just says "@AGENTS.md"
├── handoff/jspsych-v1/          # this folder, read-only (see its README.md)
├── src/
│   ├── main.ts                  # boots jsPsych, reads token, builds timeline
│   ├── timeline.ts              # assembles slots from config + assignment
│   ├── blocks/                  # v1_0_consent.ts … v1_7_close.ts, calibration.ts
│   ├── assignment.ts            # token lookup + seeded fallback
│   └── export.ts                # row schema, JATOS submit, local download
├── stimuli/                     # *.yaml content (human-owned), images/
├── scripts/                     # make-assignments.ts, check-images.ts, lint-words.ts
├── tests/                       # unit/, invariants/, e2e/
├── docs/codebook.md             # generated from stimuli + schema
└── data/                        # gitignored: assignments, pilot and real exports
```

## 6. Data schema

Long format, **one row per trial**. Every row has:

| Column | Notes |
|---|---|
| `sgic` | Typed in V1.0. Join key to the main-study assignment sheet (`SGIC, section, group, arm, cadence, …`; OL §1) |
| `session_id` | Random UUID per run |
| `token`, `assignment_id`, `assignment_source` | `table` or `fallback` (+ `seed`) |
| condition fields | All the fields from §4.2, repeated on every row |
| `block`, `block_position`, `slot`, `trial_index` | Where the trial sat in this person's timeline |
| `item_id`, `item_role` | e.g. `qq_pair1_A`, `zeno_clue_3`, `zeno_filler_3`, `v13_C_membership_torch` |
| `stimulus_text_hash` | Hash of the exact wording shown (catches wording drift) |
| `response`, `response_label` | Raw and readable |
| `rt_ms` | Integer, from jsPsych `rt` |
| `slider_start` | V1.4 only |
| `time_elapsed_ms`, `timestamp_iso` | |
| `build_version`, `stimuli_version` | Commit hash; hash of `stimuli/` |
| `user_agent`, `screen_w`, `screen_h`, `run_mode` | `lab` / `own_device` / `pilot` / `dev` |

The SGIC key and the assignment table are held apart from response data (OL §9). Analysis copies
are de-identified. Real data is never committed.

## 7. Testing strategy

1. **Unit (Vitest):** the assignment generator is balanced (each level within ±1 per block of
   rows). The token lookup works. The seeded fallback is deterministic.
2. **Timeline invariants:** build the timeline for **every** combination of conditions (or all
   rows of a generated table) and assert I-ORDER, I-QQ-ADJ, I-V13-SPACING, I-V16-SPACING,
   I-ZENO, I-ONE-ITEM and I-ASSIGNED. These run without a browser.
3. **Content lint:** `scripts/lint-words.ts` scans every student-facing string in `stimuli/`
   for the I-WORDS list (case-insensitive). `check-images.ts` checks the picture sizes. Both
   run in CI.
4. **Simulation:** run `jsPsych.simulate(timeline, "data-only")` headless for every condition,
   then validate each export against the §6 schema. Commit one small **synthetic** fixture
   (`tests/fixtures/synthetic.csv`) so the analysis code can be written against the real
   schema. Model-based synthetic data (for the model-recovery and classical-null simulations,
   A7.1, TASKS §2) are made by the analysis code in this schema, not by this repo.
5. **E2E (Playwright):** one click-through per Zeno schedule and per V1.3 round order. Check
   that back navigation fails and that the export arrives.
6. **Manual pilot checklist (Dec 5; OL §8):** think-aloud (do *latch* and *clock* read as
   intended?), total time within 25–30 min, export joins with a test assignment sheet by SGIC,
   and picture familiarity collected.

CI runs 1–5 on every PR. A PR that fails an invariant test is not merged.

## 8. Milestones

| When | Milestone | Done means |
|---|---|---|
| **Dec 1** | **M0 skeleton** | Repo, CI, assignment generator, token lookup, export + schema, V1.0/V1.7 stubs, invariant-test harness |
| **Dec 4** | **M1 pilot build** | All blocks with draft content from this file, clue-calibration form, all tests green, deployed for the pilot |
| Dec 5 | Pilot | Run the §7.6 checklist; collect clue ratings and picture familiarity |
| Dec 6–15 | **M2 fixes** | Wording fixes from the think-aloud; clue leans updated from calibration; open decisions in §10 resolved |
| **Dec 19** | **Freeze** | Tag `v1.0.0`; `build_version` and `stimuli_version` recorded; no content changes after this without a logged amendment |

## 9. Working agreement (humans and agents)

| Area | Owner | Agents may… |
|---|---|---|
| Item wording, instructions, clue text, compounds, pictures | Research team (QC lead) | Copy them *exactly* from an issue or this file into `stimuli/`. Never invent, reword, "fix" grammar, or translate |
| Conditions, counterbalancing, slot layout, primary QQ pair | Research team (QC lead) | Implement and test them |
| Consent, privacy notice, grade-neutrality, debrief text | Research team + ethics adviser | Insert as given; leave `TODO(ethics)` placeholders until supplied |
| Licensed scales | Not used in V1. Never add them | — |
| Code, tests, CI, build, scripts | Tooling team | Yes, freely, through PRs |
| `handoff/jspsych-v1/` | Upstream repo | **Never edit.** Read only |

- A PR that touches `stimuli/` must cite the source (`OL §4.2` or the issue) and needs a
  research-team reviewer.
- Agents work on branches and open PRs. A human merges.
- When a spec is unclear or contradicts itself, stop and open an issue labelled `spec-question`.
  Don't pick an interpretation silently.
- Never commit anything in `data/`, real exports, the assignment table, or SGIC keys.

## 10. Open decisions

| Decision | Owner | Default until decided | Needed by |
|---|---|---|---|
| Hosting: self-hosted JATOS vs a jsPsych hosting service | Tooling + research lead | JATOS | Dec 1 |
| Interleaving layout for V1.3 rounds and V1.6 items (§2.1) | QC lead | Layout in §2.1 | Dec 1 |
| Order of the three V1.6 versions | QC lead | Random, balanced, logged | Dec 1 |
| "Prefer not to answer" on V1.5/V1.6 binaries | QC lead | Include it (as A7.5 does for the main study) | Dec 1 |
| Design A compound list (4–6) and priming sentences | QC lead | The examples in §2 only | Dec 4 |
| V1.3 picture set (~6) | QC lead + tooling (rendering) | The items named in §2 | Dec 4 |
| V1.5 pairs; which one is primary | QC lead | Pair from §2; primary set before pre-registration | Dec 15 |
| SGIC recipe | Research team | Placeholder text field + collision check | Dec 4 |
| Target N | QC/analysis lead (from the OL §4.3 sims) | 60–120 (A8 uptake) | Dec 19 |
| Lab vs own laptop | Research lead | Both supported; `run_mode` logged | Dec 4 |
| Incentive + equivalent non-research alternative (A8) | Research lead + ethics | Not part of the app | — |
| Mirrored "working" clue set | QC lead | Not built | After pilot |
| Privacy-notice template (PH Data Privacy Act 2012) | Ethics adviser | `TODO(ethics)` placeholder | Dec 4 |

## 11. Glossary (for developers)

- **SGIC:** self-generated identification code. Students build it from a fixed recipe, so their
  data can be linked across sessions without names.
- **Arm:** which circuit tool a student's section uses. Never shown or named on screen.
- **QQ equality:** a no-free-parameter prediction about how answer frequencies change when the
  order of two yes/no questions is swapped. It only holds if nothing comes between the two.
- **CbD (Contextuality-by-Default):** an analysis that checks whether answers depend on
  context beyond what the setup can explain classically.
- **CHSH:** a correlation bound from physics, used in the main study (Design B), not in V1.
- **Zeno effect:** the claim that asking for a judgment often "freezes" it. Tested in V1.4
  against a classical anchoring model.
- **Membership overextension / typicality enhancement:** rating a combined category above one
  of its parts (yes/no and 1–7 outcomes, kept separate).
- **Disjunction effect:** choosing X when the outcome is known to be either A or B, but not
  when it is unknown.

---

## Appendix A. Starter `AGENTS.md`

```markdown
# Agent rules for this repo

Read HANDOFF.md first. It is the spec. `handoff/jspsych-v1/reference/` holds its sources.

## Never
- Edit anything under `handoff/jspsych-v1/`. It is a read-only snapshot.
- Write, reword, translate or "improve" any participant-facing text. Copy it exactly from an
  issue or HANDOFF.md, and cite the source in the PR.
- Use unseeded randomness. All conditions come from the assignment row.
- Add fields that collect names, emails, student numbers or other identifiers besides the SGIC.
- Commit anything in `data/`, real exports, or assignment tables.
- Use these words in participant-facing text: quantum, entanglement, bias, experimental,
  control group, the game group, we expect, redstone, mesecon, Minecraft, Mineclonia, Luanti,
  Logisim.
- Merge your own PR.

## Always
- Run `npm test` (unit + invariants + lint) before opening a PR.
- When the spec is unclear, open a `spec-question` issue instead of choosing.
- Keep content in `stimuli/*.yaml` and logic in `src/`.
```
