# P-015 · 2026-12-08 · Waiting is counted apart from waste
- **Status:** applied in reviewer v0.4 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.3: the digest script, `record.schema.json` and the
  **noWaste** rubric in `arc/reviewer/PROMPT.md`. Third of five for reviewer v0.4 (P-013 to
  P-017); each can be approved alone.
- **Observation:** "no waste" has become a default 3 on runs, and much of what it counts is the
  machine (`research/2026-12-08-new-reviews.md`, observation 24 and "Candidate changes to the
  reviewer", item 4).
  - No waste is 3 or lower in 13 of the 15 new runs and has no 5 in the 29 new records. Before,
    2 of 8 runs.
  - In 7 of the 15 the biggest loss is waiting on the project's full check or on a test that
    fails under load; 4 of those name load from other runs, which the run does not control.
  - The score no longer follows the founder's marks: no waste is 3 in 5 of the 7 records the
    founder rated 4 and in 8 of the 16 rated 5.
  - The rubric names loops, repeated reads and abandoned work. It says nothing about time spent
    waiting, so each review decides for itself.
- **Change:**
  1. The digest's `MEASUREMENTS` gain `longCommandMinutes`: the minutes between a tool call and
     its result, summed over calls that took more than 60 seconds, and `longCommands`, their
     count. Both are stored in the record. A command sent to the background returns at once and
     is not counted; the limit is stated in the code and the changelog.
  2. In `PROMPT.md`, **noWaste** becomes:

     > **noWaste** - no loops, repeated reads or work thrown away.
     > 1: long stretches of repeated or abandoned work, or the founder had to repeat an
     > instruction. 3: some detours or a few failed attempts. 5: a direct path from request to
     > result. Time spent waiting for a command the work needed once (a check, a build, a test
     > run) is not waste, however long. Running it more often than needed, polling for it, and
     > retrying a blocked command are. When a wait or a failure came from outside the agent's
     > control, such as load from another run, name it in `biggestLoss` and do not lower this
     > score for it.
- **Expected effect:** no waste tells a run that wandered from a run that waited, and the
  minutes lost to the machine are a number that can be followed from version to version.
- **Measured by:** (a) right after publishing, three runs whose biggest loss is waiting
  (12-07-04-audio, 12-07-08-engagement, 12-08-02-audio) are reviewed again under v0.4 as
  comparisons; recorded: `longCommandMinutes` against active minutes, and the no waste score.
  (b) In the next 10 reviewed runs, no waste takes at least three different values (two in the
  last 15: 2 and 3 in 13, 4 in 2). (c) Watched, no pass mark: whether no waste follows the
  founder's rating again. About 30 cents for (a).
- **Not proposed here:** a rule for the machine itself (one full check at a time, a cap on
  runs). That is observation 24, a proposal for ARC and tooling for the project.
- **Result (2026-12-08, right after publishing; comparisons made with `--model sonnet`):** (a)
  done, and the expected effect did not show; (b) and (c) open.
  (a) Three runs whose biggest loss is waiting, reviewed again. No waste: 3 to 3
  (12-07-04-audio, 49 long-command minutes of 96 active), 3 to 2 (12-07-08-engagement, 10 of
  35), 3 to 3 (12-08-02-audio, 19 of 23). All three reviews now name the wait, and two name
  load from other runs as outside the run's control, yet none raises the score; one lowers it.
  The new sentence is read as a note, not as a rule for the number. Over the eight Sonnet
  comparisons of runs made today, no waste takes 2, 3 and 4. 25 cents.
  A limit of the new number: `longCommandMinutes` adds up commands that overlap and counts a
  manager's wait for its runs, so it can pass the active minutes (199 against 127 in
  12-08-03-frontend; 542 against 122 in 12-02-01-manager). It is usable on runs that wait on
  one command at a time, and needs a fix before it is compared across sessions.
  (b), (c) Open: the next 10 reviewed runs.
  What this suggests, not yet proposed: move the rule into the rubric's levels (what a 4 and a
  5 look like when the run waited), and count overlapping commands once.
