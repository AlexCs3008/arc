# P-030 · 2026-12-18 · A short yes approves only the step just named
- **Status:** rejected (by the founder 2026-12-18, after the trial below)
- **Observation:** `research/2026-12-18-foundations-first-pass.md`, section 2, from a count of
  this repository's 40 log entries by one agent (not checked by a second reader).
  - 3 times a short word from the founder ("Start the plan", "go ahead", "Lets go") was read
    as a larger step than the one on the table.
  - On 2026-12-17 the session reviewer scored scope 2 of 5 for that: after two such messages
    the session built a check, wrote two proposals and published ARC v0.4. The founder marked
    the review fair.
  - This project has kept the rule since then as a note of its own; ARC's template says only
    "Build exactly the phases or steps the prompt names".
- **Change:** `arc/ARC.md`, Layer 1, the `PROCESS.md` template, "Building". Old:
  ```
  it names none, build one and stop. For each phase: build it with tests, check every agent criterion
  ```
  New:
  ```
  it names none, build one and stop. A short yes ("agreed", "go ahead") approves the step the
  agent last named to the founder, and nothing after it. For each phase: build it with tests, check every agent criterion
  ```
- **Scope:** every project. The evidence is this project and one founder; the principle (an
  approval covers what was named) does not depend on the project.
- **Expected effect:** fewer sessions that do more than was asked after a short approval.
- **Measured by:** in the next 20 log entries of this repository, cases where a short yes was
  read as a larger step: 0 (3 in 40 now). Counted by hand from the "Founder" and "Judgment
  calls" lines. Also watched, no mark: the reviewer's scope score.
- **Exposure:** in those entries, how often a session that got a short yes says which step it
  took it to approve. By hand; a script cannot judge it.
- **If not met:** revise once (the wording), then remove.
- **Reaches a project through:** its `PROCESS.md`, the founder's step or a session there.
- **Limits of the evidence:** one project; the count has one reader; the study has had no
  second reader on another model (D-023).
- **Tried before approval (2026-12-18):** `research/2026-12-18-proposal-trials-p030-p032.md`. Not shown:
  on Sonnet, in a two-turn test on a small project, 5 of 5 sessions stopped after one step with
  the line and 5 of 5 without it. The test does not reproduce the long sessions the three cases
  come from.
