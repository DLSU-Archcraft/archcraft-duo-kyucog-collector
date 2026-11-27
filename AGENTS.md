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
