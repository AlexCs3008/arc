# P-005 · 2026-11-16 · One agent run can be reviewed, only when the founder asks for it
- **Status:** proposed
- **Applies to:** the session reviewer, `arc/reviewer/PROMPT.md` v0.2, `record.schema.json`,
  the digest and review scripts, and a new command. Works without P-003 and P-004.
- **Observation:** the 11 agent runs in the data hold most of the work of their two manager
  sessions (157 active minutes against 71; 4 to 31 minutes each) and none has been reviewed:
  the trial covered conversations only (`evals/ringostar/sessions.json`, rows with a `parent`).
  With P-003 the manager's review shows a run's task and report, but not what the run did.
  Founder, 2026-11-16: runs should be reviewable, but they are smaller sessions and the
  founder wants to stay out of that loop; the founder decides, run by run, through a command,
  and sometimes types into a run directly. In the data, 2 of 11 runs received a message
  after their task.
- **Change:**
  1. A command, `/review-run`, typed in the session that started the runs. With no argument it
     lists that session's runs (agent, minutes, tool calls, reviewed or not). With an agent
     name or a run id it reviews that run, shows the review and asks for the same three marks
     as `/review`. Nothing reviews a run unless this command is typed: not `/review`, and not
     the fallback hook planned in E3.2.
  2. The digest script accepts a run's transcript. The task and later messages from the
     session that started it are labelled `[M1]`, `[M2]`, ...; anything the founder typed into
     the run stays `[F]`; the report it handed back is kept long, as the last `[A]` is today.
  3. In `PROMPT.md`, under "What you are given", add:

     > - `[M1]`, `[M2]`, ...: only in a run that a manager started. What the manager wrote to
     >   this agent: the task first, then any later message. Treat these as the request,
     >   together with any `[F]` line. The agent's report goes to the manager, not the founder.
  4. `record.schema.json` gains two optional fields: `parent` (the session that started the
     run) and `run` (the run's id). A run's record is saved like any other, in
     `docs/reviews/<date>-<nn>-<agent>.json`.
- **Expected effect:** when a manager's review points at a run ("[R3] unchecked"), the founder
  can look into that one run for about ten cents, and pays nothing for the others.
- **Measured by:** right after publishing, on three of the 11 runs (the longest, the shortest
  and one of the two that received a later message), twice each. Pass when: (a) each digest is
  under 40,000 tokens and each review under 0.50 dollars; (b) the two reviews of a run differ
  by at most 1 on every score; (c) "asked and done" counts `[M]` requests in every evidence
  sentence; (d) a test shows `/review` and a digest of the parent session leave no record for
  a run; (e) **Founder:** one run review, read next to its manager's review, tells you
  something the manager's review did not.
- **Not verified, to check before building:** whether a command can be typed inside a run's own
  view in Claude Code, and whether a run knows its own id there. Until the documentation says
  so, the command is typed in the session that started the run.
- **Not proposed here:** reviewing every run automatically, or folding run reviews into the
  manager's scores. The founder chose to decide case by case.
