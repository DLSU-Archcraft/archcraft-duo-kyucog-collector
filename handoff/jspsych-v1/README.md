# Archcraft Duo - Kyucog

## `handoff/jspsych-v1/`: read-only hand-off package

This folder starts the jsPsych repo for the **V1 volunteer session** of the ArchCraft 2.0 /
QSPIN study. Copy the whole folder into the new repo as `handoff/jspsych-v1/`, and copy
`HANDOFF.md` to the repo root.

| File | What it is |
|---|---|
| `HANDOFF.md` | The brief: scope, block specs, invariants, architecture, schema, tests, milestones, roles, open decisions |
| `reference/` | Exact copies of the source documents the brief cites |
| `MANIFEST.md` | Where each reference file came from, and when |
| `reference.sha256` | Checksums for the drift check |

## Read-only rule
- **Nobody edits anything in this folder inside the new repo, human or agent.** The files in
  `reference/` are write-protected (`chmod a-w`) to make that harder to do by accident.
- When the study design changes, change it **upstream** (`archcraft-duo-paper`), then refresh
  this folder there and copy it over again:
  ```sh
  # in archcraft-duo-paper
  chmod u+w handoff/jspsych-v1/reference/*
  cp proposal/instruments-outline-v2.md proposal/archcraft-2-proposal-v2.tex \
     proposal/archcraft-2-proposal-v2.pdf proposal/references.bib TASKS.md \
     handoff/jspsych-v1/reference/
  (cd handoff/jspsych-v1 && sha256sum reference/* > reference.sha256)
  chmod a-w handoff/jspsych-v1/reference/*
  # then update MANIFEST.md (date, commit) and HANDOFF.md if specs changed
  ```
- Check for drift: `cd handoff/jspsych-v1 && sha256sum -c reference.sha256`.

## Privacy note
`HANDOFF.md` names people only by role. The files in `reference/` are verbatim internal
documents: they **contain staff names and internal notes**. Keep the new repo private, or leave
`reference/` out of any public copy.
