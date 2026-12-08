# P-018 · 2026-12-08 · Runs side by side share one machine: one full check at a time, and no more runs than it carries
- **Status:** applied in v0.3 (approved by the founder 2026-12-08)
- **Set:** first of three for ARC v0.3 on what v0.2's runs met in use (P-018 to P-020); each can
  be approved alone.
- **Observation:** observation 24 (`research/2026-12-08-new-reviews.md`): work can be
  independent while the machine is shared.
  - Waiting on the project's full check, or on a test that fails under load, is the biggest
    loss in 7 of the 15 runs reviewed after ARC v0.2 (12-07-03-frontend, 12-07-04-audio,
    12-07-06-release, 12-07-08-engagement, 12-08-02-audio, 12-08-03-frontend,
    12-08-04-frontend). Four name load from other runs; two name only the length of the check;
    one made its own load.
  - All seven are runs of one session, 2536ec87, which ran up to 4 at once (12-08-01-manager:
    234 active minutes, 15 founder prompts, founder rating 4, biggest loss the shared machine).
    12-04-01-manager names the same with 2 runs at once. So the evidence is two days.
  - In 3 reviews a failure under load was read as a flaky test and run again; one run was then
    sent to fix the test and spent 127 minutes without making it fail (12-08-03-frontend).
  - The test count in the evidence grew from about 210 to 589 in ten days and a full check from
    about 4 to 6.5 minutes; in that project the commit hook runs the full check, in every
    worktree. Layer 0, step 3, already says the hook runs the fast checks for the part that
    changed and the end-to-end tests run in the check command; the project's hook does more
    than ARC asks.
  - Measured under reviewer v0.4 on three of those runs: 49 of 96, 10 of 35 and 19 of 23 active
    minutes were spent in commands longer than a minute (P-015's Result).
  - ARC v0.2 says the manager may start as many runs as there is independent work, and that
    runs share the usage limits. It says nothing about the machine.
- **Change:** Layer 4, "Running agents", at the end of "How many at once". Old:
  ```
  limit resets, and resumes them after the reset.
  ```
  New:
  ```
  limit resets, and resumes them after the reset.
  Independent work still shares one machine. The manager starts no more runs at once than
  the machine carries without checks failing or queueing longer than they run. A check that
  fails while other runs are working is run again alone before the failure is called flaky
  or anyone is sent to fix it. A project whose runs work side by side gives its check
  command a lock for the machine, so two full checks never run at once: a second one waits
  its turn and says who holds the lock.
  ```
- **Revised 2026-12-08:** the first text put the lock in layer 0, step 2, so every project
  built it at setup. The founder asked whether it helps every project. It does not: a project
  with one session at a time never uses it, a lock is script that can go wrong (one left
  behind by a killed check blocks the next), and the evidence is one project over two days.
  The lock now sits with the runs it serves and a project adds it when it first needs it.
- **Scope:** the two sentences for the manager, every project that starts runs. The lock, only
  projects whose runs work side by side; today that is RingoStar. This repo starts no such runs
  and adds no lock.
- **Expected effect:** runs stop losing their time to each other's checks, a failure caused by
  load is no longer chased as a fault, and the manager counts the machine, next to the work and
  the usage limit, when it decides how many runs to start.
- **Measured by:** in the next 10 reviewed runs from sessions that ran 3 or more runs at once:
  (a) runs whose biggest loss is waiting on a check or on load: at most 2 (7 of 15 now); (b)
  reviews in which a failure under load was rerun or fixed as flaky without a run alone: 0 (3
  now). Recorded, no pass mark: `longCommandMinutes` over active minutes on those runs (0.29 to
  0.83 on the three measured), runs at once per session (from the record's `runs`), and the
  founder's rating of those sessions.
- **Reaches a project through:** the manager's charter at HR's next review, and, where runs
  work side by side, the project's check command (the lock). In RingoStar the check command
  and the hook belong to release. Whether that project's hook goes back to the fast checks of layer 0, step 3, is its
  own decision; with the lock alone, nine runs queue for one check each.
- **Checked against the documentation (2026-12-08, code.claude.com/docs/en/hooks, by a Sonnet
  agent):** Claude Code has no built-in way to let one command run at a time across sessions;
  matching hooks run in parallel. A lock held by the project's own check script is the simple
  way. Outside practice, read the same day: a machine-wide lock or a queue around heavy checks
  is what practitioners running parallel agents report using; no source was found for an agent
  that schedules other agents' processes (the founder's first idea), and the one that speaks to
  it says fixed code first, a model only where judgment is needed.
- **Not proposed here:** a scheduler agent; a fixed cap on runs (P-008 removed one, on the
  founder's word, and the right number depends on the machine and the check); how a project
  makes its tests steady under load.
