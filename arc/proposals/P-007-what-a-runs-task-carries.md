# P-007 · 2026-11-29 · A run's task carries its inputs, what done means, its order and commit points
- **Status:** applied in v0.2 (approved by the founder 2026-11-29, in the trimmed form below)
- **Set:** second of five on how the manager runs agents (P-006 to P-010). Placed in the section
  P-006 creates; without P-006 it lands at the end of the manager's part of layer 4.
- **Observation:** observation 20: a run's task can be clear and still incomplete
  (`research/2026-11-28-new-reviews.md`, sections 3 and "Candidate observations", item 3).
  - 4 of 8 run reviews name, as their one change, something the task or the order of runs should
    have given the run: the key files and a split that commits the work in pieces
    (11-21-01-frontend); a pass tolerance the criterion did not state, which the run kept tuning
    towards (11-21-04-audio, no waste 3); a spec that a run started at the same moment was still
    producing (11-27-03-frontend); a test target another owner should have added first
    (11-21-05-audio).
  - The delegation line called every task clear in 3 of 3 sessions (11-22-01-manager,
    11-26-01-manager, 11-27-01-general). The tasks were 1,736 to 3,834 characters, so they were
    not short; they left things out.
  - The three largest amounts of context read before a first change are frontend runs: 127k,
    134k and 138k tokens (11-27-03, 11-27-02, 11-21-01).
  - Of the 4 runs a usage limit stopped, the 2 that had started changing code had their work
    uncommitted when they stopped (the resume messages in the digests of e5bdba2b and a547898f);
    the other 2 had changed nothing yet.
  - ARC has no recipe for what a run's task carries; the charter recipe covers what an agent
    knows about its area, not about one step.
- **Change:** a paragraph at the end of "Running agents" (P-006), before "Charter recipe". Old:
  ```
  ### Charter recipe
  ```
  New:
  ```
  **The task.** A run's task carries what the run would otherwise have to find or guess, and
  leaves how to build it to the run:
  - the step and where to stop;
  - what done means, with numbers where the criterion is measured ("under 200 ms on the
    reference file", not "fast");
  - the files, docs and decisions to read first, by path;
  - what the step depends on. A step that needs work another agent has not merged yet (a test
    target, a spec) starts after that work is merged;
  - commit points: each checked piece is committed, so a run that stops leaves its work committed.

  ### Charter recipe
  ```
- **Revised 2026-11-29:** after `research/2026-11-29-sizing-agent-runs.md`, trimmed to what the
  runs missed. Two items were removed: how to check (the charter's "Done means" and P-011 carry
  it) and what the report says (P-010 asks the manager to check rather than relay). The sources
  warn against managers that prescribe too much, so the task now says what, not how.
- **Expected effect:** runs stop paying for what their task left out: tuning towards a mark
  nobody wrote down, reading widely for files the manager already knew, building beside work
  that is not there yet, and losing uncommitted work to a stop.
- **Measured by:** (a) in the next 8 reviewed runs (the founder picks them, D-011), the one
  change points at the task or the order of runs in at most 1 (4 of 8 now). (b) Runs stopped
  before their report with uncommitted work: 0 (2 of 4 stopped runs now). Read from the reviews
  and the digests. Also watched, with no pass mark: context read before the first change in
  frontend runs (127k to 138k tokens in 3 of 4 now).
- **Reaches RingoStar through:** its manager charter (HR, the founder's step), as P-006.
- **Not proposed here:** a reviewer change so that "clear" in the delegation score also asks
  whether the task was complete; that is a candidate for reviewer v0.4 (the same study, reviewer
  change 3).
- **Result (2026-12-08; set and cut-off as in P-006's Result; the reviewed runs in record order):**
  both marks not met.
  (a) Not met: of the first 8 reviewed runs after the cut-off (records 12-03-02, 12-03-03, 12-03-04,
  12-04-02, 12-07-03, 12-07-04, 12-07-05 and 12-07-06), the one change points at the task or the
  order of runs in 5 (12-03-02, 12-03-03, 12-03-04, 12-04-02, 12-07-03), at the task and at the tools in 1 (12-07-05) and at
  tools or notes in 2 (12-07-04, 12-07-06); the mark was at most 1 (4 of 8 before). What they ask
  the task to carry changed: no longer the inputs, the criterion or the commit points that P-007
  names, but facts about the working place (which paths the worktree allows, that the commit hook
  already runs the whole check, a quiet machine) and a smaller step. Over all 14 reviewed runs
  after the cut-off: 9 point at the task, 1 mixed, 4 not. Ordered by start time instead of record
  order, the 8 differ by one run (12-07-07 for 12-07-04) and the verdict is the same.
  (b) Not met: 1 of 1 run stopped before its report left uncommitted work (the audio run of
  f2e75a80, a usage limit: its first checked piece was committed, its edits to two files of the
  next were not); the mark was 0 (2 of 4 before). None of f2e75a80's 10 runs is reviewed.
  Also watched, no mark: context read before the first change, the 5 reviewed frontend runs after
  the cut-off: 168k (12-08-06), 168k (12-04-02), 121k (12-07-03), 66k (12-08-03), 40k (12-08-04);
  before, 127k to 138k in 3 of 4.
  Limits: the reviewer's "one change" always names something; 4 of the 8 runs come from one
  session (2536ec87), and the founder chooses what is reviewed.
- **After the result (2026-12-17, the founder, under D-022): revised once, not removed.** The
  text in ARC stays as it is. What changes is how it is measured, because mark (a) could hardly
  be met: the reviewer's "one change" always names something and often lands on the task.
  - **Mark (a), new:** in the next 8 reviewed runs (the founder picks them), the one change names
    as missing one of the five items this paragraph lists (the step and where to stop, what done
    means, the files to read first, what the step depends on, commit points) in at most 1. Not
    counted this way on the 8 runs of 2026-12-08; the Result above says their asks had moved to
    other things.
  - **Mark (b):** not shown, neither met nor not met: it rests on one stopped run. It is read
    again when at least 4 runs have stopped before their report.
  - **Exposure:** counted by hand, since a script cannot judge it (roadmap, E5): of the tasks of
    those 8 runs, how many carry each of the five items.
  - **If not met:** a proposal to remove the paragraph (D-022: revised once and not met again).
  - **Not proposed here:** what the runs of 2026-12-08 did ask for, facts about the working place
    (which paths a worktree allows, what the commit hook runs) and a smaller step. That is a
    candidate for a proposal of its own.
