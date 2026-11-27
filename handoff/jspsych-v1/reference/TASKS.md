# TASKS — ArchCraft 2.0 (2nd term AY2026–2027)

Source of truth for deadlines: *All Meetings Document* (minutes, Nov 14, 2026) and
`inferences/questions-for-proposal.md`. Dates are 2026 unless stated.

## Milestones

| Date | Milestone |
| --- | --- |
| **Nov 21** | Main proposal + slides ready for Sir Roger, Ms. Jiji, Sir Hiroki |
| Nov 28 | Module templates done |
| Dec 5 | Standard testing of modules (team or chosen testers) |
| Dec 19 | All materials finalized |
| Jan 2027 | Term starts; data collection begins (pre-test, baseline) |

## 1. Main proposal and slides — Roan, Lorenz, Claude (due Nov 21)

- [x] Proposal outline → `proposal/outline.md`
- [x] Slide outline → `slides/outline.md`
- [ ] Team review of both outlines (incl. the design change from rev2: section-level assignment)
- [ ] Draft full proposal in LaTeX (`proposal/archcraft-2-proposal.tex`) from the outline
- [ ] Draft slides (LaTeX/Beamer) from the slide outline — only after the proposal draft
- [ ] Figures: own Luanti screenshots and diagrams; any web images must be CC/public domain and credited
- [ ] Verify citations recalled from memory (Aerts & Sozzo 2011; Bruza et al. 2009)
- [ ] Update `README.md` "Confirmed design decisions" (still describes within-section randomization, ~200 students)

## 2. Volunteer quantum-cognition study — sequential addendum (after the main proposal)

Separate, optional, research-team-run study during the term. Design in
`inferences/quantum-cognition-surfaces-in-archcraft.md`, Addenda 2–3.

- [ ] Addendum proposal (`proposal/addendum-qc-volunteer-study.md` → LaTeX)
  - [ ] Motivation: why quantum cognition for interactive learning, and the gap (Brikho 2026 §3.6)
  - [ ] Item allocation: main vs volunteer
  - [ ] Volunteer protocol: Design A, §1, §6 latency, controlled Zeno task, extra QQ pairs, full §2
  - [ ] Consent, linkage to main data by student ID, both-arm recruitment
- [ ] Addendum slides (3–5 slides, appended to or following the main deck)
- [ ] **Incentive:** Sir Roger approved a small course-point incentive (stub; a personal reward may replace it).
      Ethics boards usually require an **equivalent non-research alternative** to earn the same points — define one.
- [x] Sir Roger approved research-team recruitment in his and the other instructors' sections
- [ ] Verify Kellen, Singmann & Batchelder (2018) on classical accounts of QQ-consistent order effects (cited from memory in A7.2)
- [ ] Classical-null simulation: generate data from a classical model, run the full QC pipeline, check the false-positive rate
- [ ] Freeze QC analysis code on simulated/shuffled data before opening real data

### Instrument changes from proposal §A7.5 (fix before Dec 19)

- [ ] Hide the previous traffic-light flag when a new flag is requested (Luanti + Logisim)
- [ ] Randomize and log a/b order within each Design B pair
- [ ] Make Design B and disjunction items required, with a "prefer not to answer" option
- [ ] Write 1–2 compatible control pairs (should show no order effect) next to the QQ pairs
- [ ] Keep remediation access independent of flag cadence
- [ ] Add attention checks to mid and post forms
- [ ] Add a baseline sense-familiarity item for Design A vocabulary (volunteer study)
- [ ] Add these to the pre-registration as the QC evidence criteria (§A7.4)

## 3. Approvals and instruments (long lead time — start now)

- [ ] Team review of `proposal/instruments-outline.md` (§10 decisions: form tool, flag form, debrief timing)
- [ ] Ask DLSU IT whether a Qualtrics license exists; if not, write the Apps Script that builds the 16 mid/post form versions
- [ ] Verify the six bib entries added 2026-11-22 for the threats table (tversky1974, krosnick1991, podsakoff2003, mccambridge2014, clark1983, popescu1994)
- [ ] Pre-registration: add the classical consistency model as a rival for Design B (proposal §A7.3)
- [ ] Email Herman / Zilles / Loui for DLCI access (paper-only by request; ask for electronic + pre/post use)
- [ ] Ethics application: main study + volunteer study as a separate protocol
- [ ] Confirm Ms. Jiji and Sir Hiroki will give class time for pre/post tests
- [ ] Pre-registration (confirmatory main study; quantum items marked exploratory, except Design B)
- [ ] Fix the self-generated ID code recipe (needed for pre/post linkage and volunteer linkage)
- [ ] Decide form tooling: Google Forms (no per-item latency) vs custom form

## 4. Modules — Enzo, Clive, Diane (templates due Nov 28)

- [ ] Standard template, Luanti + Logisim versions of each module
- [ ] Resolve module list: minutes list 8 modules + Module 9 project; zettel `two-competing-module-lists` still open

## 5. Luanti tooling — Justin, Clive, Diane

- [ ] Standard template world + Lua API for lamps/buttons (public repo, README)
- [ ] Confirm multiplayer works (fallback: roles split outside the game)
- [ ] Q&A generation (private repo)
- [ ] Block-placement timeline logging mod (limitations note; needs a line in the consent form)

## 5b. Logisim edit-timeline logging — owner TBD (before Dec 19 freeze)

Control-arm counterpart to Justin's Luanti mod, so process traces can be compared across arms
and both arms face the same "being logged" reactivity.

- [ ] Assign an owner (Java)
- [ ] Choose approach (recommended first): (1) patched pinned Logisim-Evolution JAR that logs every undoable edit at the central action path; (2) JAR-library add-on with circuit listeners, auto-loaded from the starter `.circ`; (3) no-code fallback: snapshot `.circ` on every save and diff the XML
- [ ] Add cryptographic signatures and encryption such that it powerful enough that only dedicated AI and users can break it,
- [ ] Verify the hook points (class/method names) against the pinned Logisim-Evolution version
- [ ] Define a shared event schema with Justin so Luanti and Logisim logs line up (timestamp, actor, action, component, position)
- [ ] Log collection: logs are local per machine, so upload them with each module submission
- [ ] Test during Dec 5 module testing
- [ ] Update `proposal/outline.md:105` ("no Logisim equivalent") and the proposal tooling section
- [ ] Update the consent/telemetry text (`archcraft-2-proposal.tex` ~l.323, ~l.425) to cover Logisim logging
- [ ] Limitations: Logisim logs are per machine (not per student) and stored on the client; Luanti logs are per player and stored on the server

## 6. Other

- [x] Meet Sir Roger this week (agenda: proposal, grades, ethics, original conference)
  - Email authors of DLCI as agreed. Can be done this week, though needs an outline.
  - Miss Jiji is confirmed not going be teaching CSARCH1 next term; however, Sir Hiroki, will and likes to participate in the Minecraft Study. So, coordination is needed with who will get the Logisim.
  - Need a discord server for support.
  - Ethics will be handled by Doc Joel; what is needed is to line out what's necessary to document for ethics in a single doc for checking and submission (e.g. typical usage of data notice for the data privacy law standard in every Google Form here in the Philipines).
  - Verilog / HDL can be and would be needed removed to minimize load according to Sir Roger.
  - Systematic design could be done without HDL provided in Minecraft.
  - Archcraft system is ought to be design around more so to extend creativity and application primarily, teaching and reinforcing concepts is secondary goal and is welcomed though it shouldn't be too stressful for students.
  - Enzo and Sir Roger come to an agreement wanting students to be able to publish research in the last module 9 (the open project) because this system. A cited example they say is that students from the Introductory Data Science Class "CSMODEL" have made a group of students conduct research about the specific winning conditions of CSGO teams for their Machine Project (MP) thanks to the widely available dataset from steam. It is stated by these students that it can be published, though they have trouble finding. Module 9 should ought to be open for students to tooling and API, so students are supported as much as possible to simulate systems in Minecraft/Luanti. Though this CSMODEL MP is possible only thanks to the open-ended nature of the machine project, to the research-focused framing. The question now begs is how can CSARCH MP, aka module 9, can be framed to have these characteristics and to be "somewhat publishable" or more.
  - Sir wants to introduce small portion of basic quantum computing concepts reversible gates to the curriculum, though questionable as to how to achieve it properly.
  - Standardize what is the "red, yellow, green" (ryg) flag system should ask. Should be for every module, but not weekly; can be bi-weekly. What specific and types of questions should be asked.
  - Grades make up can be pushed for a later date, though it will be nice to think of an outline such as the ryg flag system grades.
  - Figure out how to involve the secondary quantum cognition study properly (small grade bonus, or not?)
- [x] Update Nate and Stephen — Diane
- [ ] Logo — Clive (for fun)

## 7. Theoretical frameworks — explore later (user has candidates in mind)

- [ ] Shortlist frameworks and map each to an RQ, a design feature and an instrument → `inferences/theory-register.md`
  - Cognitive Load Theory (load scale already in instruments; worked examples and fading)
  - Self-Regulated Learning (traffic-light flags and calibration as SRL monitoring)
  - Persuasive friction (deliberate friction vs PSD's reduction principle; AI-resistant process)
  - Others to add
- [ ] Decide which are framing only vs. which get their own hypothesis (watch survey burden)
