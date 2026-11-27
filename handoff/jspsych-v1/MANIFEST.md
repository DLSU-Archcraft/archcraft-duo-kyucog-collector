# Manifest: reference snapshot

**Snapshot taken:** 2026-11-27, from `archcraft-duo-paper` at HEAD `c9f6698` (branch `main`).
Checksums are in `reference.sha256`. To check for drift, run `sha256sum -c reference.sha256`
from this folder.

| File in `reference/` | Source path (upstream) | Git state at snapshot | sha256 (first 12) |
|---|---|---|---|
| `instruments-outline-v2.md` | `proposal/instruments-outline-v2.md` | **Uncommitted working copy** (untracked) | `1994ff4f5807` |
| `archcraft-2-proposal-v2.tex` | `proposal/archcraft-2-proposal-v2.tex` | **Uncommitted working copy** (untracked) | `0acd20c836a1` |
| `archcraft-2-proposal-v2.pdf` | `proposal/archcraft-2-proposal-v2.pdf` | **Uncommitted working copy** (untracked) | `8005485bc786` |
| `references.bib` | `proposal/references.bib` | Committed at `c9f6698` | `4e6d11cae4ac` |
| `TASKS.md` | `TASKS.md` | Committed at `c9f6698` | `351831b6cffa` |

Because three sources were uncommitted, `c9f6698` alone can't reproduce them. The checksums
are the record. Once upstream commits them, refresh the snapshot and record the new commit here.

Left out on purpose:
- `proposal/instruments-outline.md`: v1, replaced by v2.
- `proposal/module9-scenario-bank.md`: not part of the volunteer session.
- `inferences/chatgpt-critique.md`: its conclusions are already in the v2 change list.
