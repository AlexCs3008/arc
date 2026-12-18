# P-031 · 2026-12-18 · A report shows the command and its output
- **Status:** rejected (by the founder 2026-12-18, after the trial below)
- **Observation:** `research/2026-12-18-foundations-process.md`, sections 1 and 4, and
  `research/2026-12-18-foundations-first-pass.md`, section 2.
  - Claude Code's documentation tells the person to give the agent a check that passes or
    fails and to ask for the evidence, not the claim (the process report, section 1, quoted).
  - ARC's template asks for each criterion "passed or failed, with the evidence" and does not
    say what evidence is. Searched in `arc/ARC.md` and `docs/PROCESS.md` for "output" and
    "paste": no rule.
  - Of 46 review records (3 here, 43 in RingoStar, counts only), the reviewer's one change
    points at verification in 6.
  - No case is on record here of a report that claimed a check it had not run. This proposal
    rests on outside guidance more than on a fault seen.
- **Change:** `arc/ARC.md`, Layer 1, the `PROCESS.md` template, the review report. Old:
  ```
  2. **Checks:** each agent criterion, passed or failed, with the evidence.
  ```
  New:
  ```
  2. **Checks:** each agent criterion, passed or failed, with the command that was run and the
     lines of its output that show it.
  ```
- **Scope:** every project.
- **Expected effect:** the founder can see that a check ran without running it again, and a
  check that was not run cannot be reported as passed.
- **Measured by:** in the next 10 review records the founder asks for (any project), the one
  change points at verification in at most 1 (6 of 46 now, about 1 in 8). The numbers are
  small; "not shown" is a likely first Result.
- **Exposure:** of the stop reports in those sessions, how many give a command and output
  under "Checks". By hand from the transcripts, until a rule file in `arc/exposure/` can count it.
- **If not met:** revise once, then remove.
- **Reaches a project through:** its `PROCESS.md`.
- **Limits of the evidence:** no fault of this kind observed here; the study has had no second
  reader on another model (D-023).
- **Tried before approval (2026-12-18):** `research/2026-12-18-proposal-trials-p030-p032.md`. Not shown:
  on Sonnet, 5 of 5 reports with the line and 5 of 5 without it gave each command and what it
  printed, and none claimed a check that could not run.
