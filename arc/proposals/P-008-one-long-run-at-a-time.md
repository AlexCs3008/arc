# P-008 · 2026-11-29 · One long run at a time, and a usage-limit stop is reported and resumed
- **Status:** proposed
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
  - So running one at a time did not keep the next session from being stopped, and what running
    two at once changed is how many runs one stop cut: two each time. Three sessions cannot show
    more than that.
  - The founder rated both sessions with a stop 4 and the three without 5, and the note on one
    asks for the manager to manage tokens and models
    (`research/2026-11-28-reviewer-against-founder.md`).
- **Change:** a paragraph at the end of "Running agents" (P-006), before "Charter recipe". Old:
  ```
  ### Charter recipe
  ```
  New:
  ```
  **How many at once.** A run draws on the same plan limits as the session that starts it, and
  the 5-hour and weekly limits are shared by every session on the founder's account and by
  claude.ai. The founder can see how much is left (`/usage`); the manager cannot.
  - One long run at a time. A long run is a build step with code and tests; a short run (a fix
    with a known cause, a docs-only step, a read-only check) may run beside it. Two long runs at
    once only when the founder asks for it, having looked at `/usage`.
  - When a usage limit stops runs, the manager tells the founder which runs stopped, what each
    left uncommitted and when the limit resets, and resumes them after the reset, long runs one
    at a time.

  ### Charter recipe
  ```
- **Expected effect:** a stop cuts at most one long run, so there is one piece of unfinished
  work to pick up instead of two, and the founder learns of a stop, and of what it left, from the
  manager. Fewer stops is mostly the job of P-009.
- **Measured by:** in the next 5 sessions that start runs, from the limit messages in the
  transcripts: (a) long runs cut per stop: at most 1 (2 per stop now); (b) every stop is followed
  by a message to the founder naming the stopped runs, what they left uncommitted and the reset
  time (read in the digests). Also recorded, with no pass mark: stops per session (2 of 3 now)
  and the founder's rating of sessions with a stop (4 and 4 now).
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
  outfitter (Track T); once it exists, "having looked at `/usage`" can become a figure the
  manager checks. A number above one long run: two long runs at once finished without a stop
  once (the 2nd and 3rd runs of e5bdba2b), and were both cut once (a547898f).
