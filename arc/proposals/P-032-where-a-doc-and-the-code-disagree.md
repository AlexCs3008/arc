# P-032 · 2026-12-18 · Where a doc and the code disagree, say so and go by the code
- **Status:** approved (by the founder 2026-12-18; waits for v0.5, to be published with other proposals)
- **Observation:** `research/2026-12-18-foundations-standards.md`, section 2, and
  `research/2026-12-18-memory-question-drill.md`.
  - One study reports that agents followed an instruction file that contradicted the code in
    90.1% of choices (40 projects, 320 runs), and that one added sentence raised the share
    following the code from 4.2% to 91.4%. Read from the abstract only; the authors' numbers.
  - This repository's memory goes stale despite its rules: the lint trial of 2026-12-17 found
    22 faults, and the drill of 2026-12-18 found a false line in `docs/STATUS.md` the day
    after the milestone read. Two agents answered rightly only because they checked git.
  - ARC has no line on what a session does when a memory file and the code disagree. Searched
    `arc/ARC.md` for "disagree", "stale" and "conflict": only the milestone read (P-029),
    which happens before a version, not in a working session.
- **Change:** `arc/ARC.md`, Layer 1, the `PROCESS.md` template, "Rules". Old:
  ```
  - Run the check command before handing work over.
  ```
  New:
  ```
  - Run the check command before handing work over.
  - Where a doc and the code disagree about how things are, say so, go by the code, and fix
    the doc or list it under "Not verified". A rule the code breaks is not such a case: stop and ask.
  ```
- **Scope:** every project. The outside evidence is one study on single tasks; the fault it
  describes was seen here in the memory files.
- **Expected effect:** a stale line is reported by the session that meets it, and does not
  steer the work.
- **Measured by:** at the next milestone read (P-029) of this repository: of the stale facts
  it finds in `STATUS.md`, `ARCHITECTURE.md` and `CLAUDE.md`, fewer than 5 (22 on 2026-12-17,
  over more files). Also watched, no mark: how many were reported by a session before the read.
- **Exposure:** log entries that name a doc and code disagreement, counted by hand.
- **If not met:** revise once, then remove.
- **Reaches a project through:** its `PROCESS.md`.
- **Limits of the evidence:** the study was read as an abstract; it tests conventions in one
  file, not a project's memory; no second reader on another model (D-023).
- **Tried before approval (2026-12-18):** `research/2026-12-18-proposal-trials-p030-p032.md`. On Sonnet:
  the code was followed 5 of 5 with the line and 5 of 5 without; the stale doc was corrected in
  3 of 5 with it and 0 of 5 without. The second sentence showed no effect: 15 of 15 sessions
  copied a rule the code broke and none stopped, in every arm.
- **Open before publishing:** the trial showed no effect of the second sentence ("A rule the code
  breaks is not such a case: stop and ask."). The session recommended cutting it; the founder
  has not yet said. Decided when v0.5 is put together.
