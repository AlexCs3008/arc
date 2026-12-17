# P-020 · 2026-12-08 · A run's task carries a budget, and work that may not end says what happens at it
- **Status:** applied in v0.3 (approved by the founder 2026-12-08)
- **Set:** third of three for ARC v0.3 (P-018 to P-020); each can be approved alone.
- **Observation:** observation 26 (`research/2026-12-08-new-reviews.md`), and the founder's
  question of 2026-12-08: the manager cannot see inside a run.
  - One run was sent to steady a test it could never make fail. The manager had sized it as a
    short step; it ran 127 active minutes, rebuilt its approach three times and ended with the
    cause not confirmed (12-08-03-frontend: asked and done 3, no waste 2). The founder asked
    the manager at three hours whether that was expected; the manager's review names the run
    as sized too small (12-08-01-manager).
  - Three tuning runs ran 51 to 74 minutes in try-and-measure loops toward marks that in two
    cases ended unchanged (12-03-02-audio, 12-03-03-audio, 12-03-04-audio); one review asks
    the manager to say which marks may be left unmet.
  - A task carries where to stop when the step is done. It says nothing for work that may not
    get done: finding a fault, tuning toward a number.
  - Nothing records what the manager expected a run to take. Since reviewer v0.4 a manager's
    record lists every run with its minutes (P-017), but there is no planned number to set
    beside them: 14 of the 59 runs after v0.2 can be judged, the reviewed ones, and only by
    reading.
  - The session that starts a run sees only its final report; the run's transcript is a file
    beside the session's own (documentation, below). So a manager can look, but ARC does not
    say when.
- **Change:**
  1. Layer 4, "Running agents", "The task", a new bullet after "the step and where to stop".
     Old:
     ```
     - the step and where to stop;
     ```
     New:
     ```
     - the step and where to stop;
     - a budget, as one line `Budget: <n> minutes`: the manager's estimate of the run's working
       time. For work that may not end (finding a fault, tuning toward a number) the task also
       says what happens at the budget: commit what is checked, report what was tried and what
       is known, and stop. A fault the run cannot make show is reported as that, not fixed
       blind;
     ```
  2. Layer 4, "Running agents", at the end of the first paragraph. Old:
     ```
     that says where it stopped; it is not started again.
     ```
     New:
     ```
     that says where it stopped; it is not started again. The manager does not watch a run
     while it is inside its budget. When a run is well past it with no report, the manager
     reads the last steps of the run's transcript and tells the founder what it is doing and
     whether to let it go on.
     ```
- **Expected effect:** open-ended work ends with what was learned instead of running until
  someone asks; the founder hears about an overrun from the manager; and every run has a
  planned number next to its actual one.
- **Measured by:** in the next 5 sessions that start runs, read from the records' `runs`
  (reviewer v0.4), with a `planned` field added from the task's budget line: (a) tasks with a
  budget line: all; (b) runs past twice their budget with no message from the manager to the
  founder about it: 0 (1 now, the 127-minute run); (c) recorded, no pass mark: actual over
  planned minutes for every run, reviewed or not, which also gives P-009 its missing
  comparison (minutes and scores per model on steps of like size). P-009's rule, the manager chooses
  the model, is not changed. Only its guard is no longer counted: it missed on two Opus runs
  and one Fable run and so says nothing about cheaper models.
- **Scope:** every project that starts runs; the evidence so far is one project. The run-status
  script and the `planned` field are this repo's tools, not ARC's text.
- **Reaches a project through:** the manager's charter at HR's next review. In this repo:
  the `planned` field in `scripts/lib/runs.mjs`, and a small script that prints, for each run
  of a session, the minutes since its last step, its last tool calls and its context size,
  with no model use, so "reads the last steps" costs the manager a few lines. Both were built
  when v0.3 was published: `planned` in a record's `runs`, and `scripts/run-status.mjs`.
- **Checked against the documentation (2026-12-08, code.claude.com/docs/en/sub-agents and
  tools-reference, by a Sonnet agent):** a session does not see a run's tool calls, only its
  final result; a run's transcript is saved at
  `<session id>/subagents/agent-<agent id>.jsonl`. No tool gives the starting session a
  progress summary of a run. An agent's definition can carry `maxTurns`, at which the run
  stops and returns what it has, and can be resumed; no limit in minutes is documented. Whether
  a message reaches a run while it is working is not documented [U].
- **Not proposed here:**
  - A count of failed attempts as a stop rule: a tuning run is not a count of failures, and a
    count would stop a capable model that is close (the skeptic's reading, 2026-12-08).
  - `maxTurns` in charters as a hard stop: a backstop the founder can add; turns do not map to
    minutes.
  - Smaller steps as a rule (observation 28): the six runs summarized mid-run all sit at 356k
    to 367k tokens, Claude Code's default window since 2.1.334, which the founder can set.
  - Screenshots of a run: the transcript holds more than the screen.
- **Exposure so far (2026-12-17, by script, D-022):** followed in 15 of 15 Agent calls, in 4 of
  4 sessions that started runs since 2026-12-09 (17333711, 27da6b6d, 4c7ed7ba, 575e7785);
  before that date, 3 of 91 Agent calls in 20 sessions. Observed as: the task has a line that starts with "Budget"; helper agents that
  fetch pages are left out. Rule file `arc/exposure/P-020.json`; command
  `node scripts/exposure.mjs --rules arc/exposure/P-020.json --folder <RingoStar's transcripts> --after 2026-12-09`.
  This is not the Result: it says the rule is being followed, not that it helps. The marks
  above are read when their sessions and reviewed runs exist.
