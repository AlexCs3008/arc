# P-008 · 2026-11-29 · Runs go side by side when their work is independent; a usage-limit stop is reported and resumed
- **Status:** applied in v0.2 (approved by the founder 2026-11-29, in the revised form below)
- **Set:** third of five on how the manager runs agents (P-006 to P-010). Placed in the section
  P-006 creates; without P-006 it lands at the end of the manager's part of layer 4.
- **Observation:** observation 18: runs are stopped by the usage limit and ARC does not plan for
  it (`research/2026-11-28-new-reviews.md`, "Candidate observations", item 1; the numbers on the
  window were counted on 2026-11-29 from the transcripts, method in the log of that day).
  - 4 of 13 runs were stopped by the 5-hour limit, in 2 of the 3 sessions that started runs
    (e5bdba2b, a547898f; records 11-21-01-frontend, 11-21-06-release, 11-22-01-manager,
    11-27-01-general). Each stop cut two runs at once; in e5bdba2b one of them had started 10
    seconds before.
  - The stops lasted 2 h 08 min and 2 h 37 min, from the limit message to the resume.
  - The limit is one budget for the whole account, not for one session. In the 5 hours before
    each stop, the transcripts on the founder's machine hold 523k and 563k output tokens, almost
    all on Opus 5.5. Before the first stop, 95% came from the stopped session and its runs.
    Before the second, 57% came from an earlier session, 8933dc95, whose 2 runs ran one after the
    other and ended just before; the stopped session, a547898f, was cut 17 minutes after it
    started its runs.
  - So running one at a time did not keep the next session from being stopped; what running two
    at once changed is how many runs one stop cut.
  - One pair of runs side by side went wrong for another reason: one built against a spec the
    other was still writing (11-27-03-frontend).
  - The founder rated both sessions with a stop 4 and the three without 5, and the note on one
    asks for the manager to manage tokens and models
    (`research/2026-11-28-reviewer-against-founder.md`).
- **Change:** a paragraph at the end of "Running agents" (P-006), before "Charter recipe". Old:
  ```
  ### Charter recipe
  ```
  New:
  ```
  **How many at once.** The manager may start as many runs at once as there is independent
  work: steps that do not need each other's results and do not change the same files. Runs draw
  on the same plan limits as the session that starts them, and the 5-hour and weekly limits are
  shared by every session on the founder's account and by claude.ai. When a usage limit stops
  runs, the manager tells the founder which runs stopped, what each left uncommitted and when the
  limit resets, and resumes them after the reset.

  ### Charter recipe
  ```
- **Revised 2026-11-29:** the first text allowed one long run at a time. The founder's word: the
  manager runs as many as it wants, as long as the work is independent. The sizing study agrees:
  the limit is one budget for the account, so a cap costs time without preventing stops, and the
  sources find parallel work sound only when it is independent
  (`research/2026-11-29-sizing-agent-runs.md`, sections 3 and 5).
- **Expected effect:** independent work runs in parallel at full speed, dependent work no longer
  starts beside what it needs, and the founder learns of a stop, and of what it left, from the
  manager.
- **Measured by:** in the next 5 sessions that start runs: (a) runs started beside a run whose
  result they need: 0 (1 now, 11-27-03-frontend); (b) every usage-limit stop is followed by a
  message to the founder naming the stopped runs, what they left uncommitted and the reset time
  (read in the digests). Also recorded, with no pass mark: runs at once, stops per session (2 of
  3 now), runs cut per stop (2 now) and the founder's rating of sessions with a stop (4 and 4).
- **Checked against the documentation (2026-11-29):**
  - code.claude.com/docs/en/sub-agents: a subagent "also sends its own requests, which count
    toward the same usage limits as your main conversation."
  - support.claude.com, "Use Claude Code with your Pro, Max, or Ultra plan" (article 11145838):
    "Pro and Max plans have a five-hour session limit and a weekly limit." "These limits are
    shared across Claude and Claude Code, meaning all activity in both tools counts against the
    same limits."
  - code.claude.com/docs/en/costs, "Using the `/usage` command": "Subscribers see plan usage
    bars, activity stats, and a usage breakdown on the same screen."
  - code.claude.com/docs/en/statusline: a status line script receives
    `rate_limits.five_hour.used_percentage`, the "Percentage of the 5-hour or 7-day rate limit
    consumed, from 0 to 100". I found no documented way for the session itself to read it.
  - Not stated in the documentation: how the limit is measured. Output tokens are used above as
    a stand-in for it, and use of claude.ai in the same hours is not in the transcripts.
- **Reaches RingoStar through:** its manager charter (HR, the founder's step), as P-006.
- **Not proposed here:** a way for the manager to read the 5-hour figure itself (a status line
  script that saves it where a session can read it). That is a tool, so it is a job for the
  outfitter (Track T).
- **Result (2026-12-08; set and cut-off as in P-006's Result):** (a) met, (b) partly met.
  (a) Met: 0 of 32 runs started beside a run whose result they need (1 before). The nearest case
  is in 4c2b2c3a: two halves of one step ran at once on a list of ids fixed in both tasks, and
  the check that needed the other half's merged result was held back and sent to the run as a
  message after the merge. Read from the tasks and digests; no review names such a case.
  (b) Partly met: 1 usage-limit stop in the five sessions (f2e75a80, 2026-12-02), cutting 1 run
  and the manager's own session. The manager warned the founder before it (the window was at
  85 percent when the run started, with the reset time) and, after the reset, said which run had
  stopped, that its first checked piece was committed and that its next edits were unfinished,
  and when the new window ends. It did not list the uncommitted files to the founder (it gave
  them to the run), and the facts came in two messages around the stop, not one.
  Recorded, no mark: runs at once at most 4, 3, 2, 4, 1 (from each run's first to last message);
  sessions with a stop 1 of 5 (2 of 3 before); runs cut per stop 1 (2 before); the founder's
  rating of the session with a stop 4 (12-02-01), of the four without 5, 5, 4, 5.
  Limits: the founder's plan changed on 2026-12-03 (usage reset to 0, usage no longer a worry:
  first message of 4c2b2c3a); f2e75a80 is the only session of the five before it and the only
  one with a stop. Outside the five, the unreviewed 3de6c3fd had 2 stops (2026-11-29 and 11-30).
