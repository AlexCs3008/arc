# P-029 · 2026-12-17 · Memory is read for faults at a milestone, and a decision marks the one it replaces
- **Status:** applied in v0.4 (approved by the founder 2026-12-17)
- **Observation:** trial 6 of `research/2026-12-17-horsemen-trials.md`, after Karpathy's "lint"
  operation (`research/2026-12-17-horsemen-karpathy.md`, sections 1 and 4). Read twice: a
  first reader on Sonnet, then a blind second reader on Opus (D-023).
  - One reading of this repository's memory files found 22 faults; the second reader judged 15
    right, 0 wrong and 7 overstated, and found 12 more, 5 of them material. The two agreed on
    the large ones.
  - The faults sat in the files a session reads first. `CLAUDE.md` and `docs/ARCHITECTURE.md`
    said the website was local, a month after it went public. `docs/STATUS.md` named decisions
    up to D-020 when D-023 existed, and said the proposal process had been used up to ARC v0.2.
    `docs/ARCHITECTURE.md` listed 8 of the 10 files that may be published and then "everything
    else is private". All were inside their size limits: a limit counts lines and cannot say a
    line is false.
  - 7 newer decisions say they supersede, replace or widen an older one whose file does not say
    so. ARC's decision format has a "Supersedes / Superseded by" line; nothing says the older
    file is touched.
  - ARC rewrites `STATUS.md` at the end of a session "if the project-level picture changed". It
    has no moment at which the other memory files are read against the code and each other.
- **Change:** two places in `arc/ARC.md`.
  1. Layer 5, a new part after "End of session (or a milestone)" and before "Parallel work":
     ```
     ### At a milestone: read the memory for faults
     Before a version, a release, or a phase the founder accepts, one session reads `CLAUDE.md`,
     `STATUS.md`, `ARCHITECTURE.md` and `SPEC.md` against the code, the decisions and each other,
     and fixes or lists what it finds: a claim something newer has overtaken, two files that
     disagree, a path or number that leads nowhere, a "Not verified" item never closed, a
     founder's box open for more than two weeks. What a script can find (a missing path, a
     number with no file) belongs in the check command.
     ```
  2. Layer 3, the decision format. Old:
     ```
     - **Supersedes / Superseded by:** <D-xxx, if any>
     ```
     New:
     ```
     - **Supersedes / Superseded by:** <D-xxx, if any>

     A decision that replaces or narrows an older one adds "Superseded by" to the older file.
     ```
- **Scope:** every project. The evidence is one reading of one project by two readers.
- **Expected effect:** the files every session starts from stop carrying facts that were true a
  month ago, and a reader of an old decision learns it was replaced.
- **Measured by:** at the second milestone reading in a project, the faults a script can find
  in the four files (a path that does not exist, a decision or proposal number with no file, a
  decision range that stops short): 0, where the first reading here found 5. And of the
  decisions written after this version that replace an older one, the older file names them in
  all. Faults only a reader finds are fixed, not counted: two readers of the same files each
  found about five the other missed, so a count would measure the reader.
- **Exposure:** a log entry at each milestone names the reading and what it found. Counted from
  `docs/log/`: milestones with such an entry, of all milestones.
- **If not met:** revise once (who reads, or when), then remove.
- **Not proposed here:**
  - A lint at every session. One reading cost about 115,000 tokens.
  - The script. In this repository it is a roadmap item; the trial's scan gave about 35 false
    alarms and needs rules for paths in other projects, dropped sections and untracked drafts.
  - A second reader for every reading. It found real faults here, at about the cost of the
    first; a project decides.
