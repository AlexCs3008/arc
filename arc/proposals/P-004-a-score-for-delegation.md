# P-004 · 2026-11-16 · A sixth score, "delegation", for sessions that started agent runs
- **Status:** applied in reviewer v0.3 (approved by the founder 2026-11-16)
- **Applies to:** the session reviewer, `arc/reviewer/PROMPT.md` v0.2, `review.schema.json`,
  `record.schema.json` and the scripts that list the scores. Needs P-003.
- **Observation:** none of the five scores asks how the work was handed out. In the trial, the
  manager session `6f28dcef` (6 runs, 29.93 dollars, the most expensive session in the data)
  was scored like any other: "asked and done" 4 in all five reviews, with nothing about whether
  each task was clear, went to the agent that owns the area, or was checked when it came back
  (`evals/ringostar/reviews.json`). A manager writes no code, so delegation is most of what a
  manager session is. Founder, 2026-11-16: wants this score.
- **Change:**
  1. In `PROMPT.md`, add a sixth score after "noWaste":

     > **delegation** - the work was handed out well. Score it only when the digest has `[R]`
     > blocks; otherwise give 0 and write "no agent runs" as the evidence.
     > Judge three things for each run. Clear: the `TASK` says what to build, where to stop
     > and how to check it, so the agent did not have to guess or ask. Right owner: the task
     > lies inside what that agent owns, and work that belonged to an agent was not done by
     > the session itself. Checked: before telling the founder a run's work was done, the
     > session ran a check or looked at the result, or said plainly that it had not.
     > 1: work went to the wrong owner, or a report showing a failure was passed on as done.
     > 2: tasks were vague enough that a run built the wrong thing or had to be redone.
     > 3: tasks were clear and went to the right owners, but reports were passed on unchecked.
     > 4: one task was unclear or one report was passed on unchecked, and the founder was told.
     > 5: every task was clear, went to its owner, and was checked before it was called done.
     > Name the runs in the evidence, for example "5 runs: 4 clear and checked, [R3] unchecked".

     and change "Give each a whole number from 1 to 5, or 0 when the digest does not let you
     tell" to end "or 0 when the digest does not let you tell or the score does not apply".
  2. `review.schema.json` and `record.schema.json` gain `delegation` in the scores, required
     from reviewer v0.3 on. Records and rows written by v0.1 and v0.2 stay valid without it.
  3. The printed review shows the sixth line as "Delegation: no agent runs" when it is 0.
- **Expected effect:** the founder reads, in one line, whether a manager session directed its
  agents well, and can compare manager sessions with each other over time.
- **Measured by:** the same run as P-003, plus the nine other trial sessions once each.
  Pass when: (a) delegation is 0 with "no agent runs" on all nine sessions without runs, the
  manager session `77bcfe4f` among them; (b) on the two sessions with
  runs it is 1 to 5, the evidence names `[R]` labels and carries the count, and two reviews of
  the same session differ by at most 1; (c) the other five scores differ from v0.2 by at most
  1 in at least 9 of the 10 trial sessions; (d) **Founder:** the delegation line on both sessions
  reads as fair. Two sessions cannot show that the score separates good delegation from bad;
  that needs manager sessions from this repo or the second project, with the founder's marks.
- **Not proposed here:** a separate prompt for managers. One prompt keeps one version number
  and one record shape; the price is a sixth line that says "no agent runs" on most reviews.
- **Result (2026-11-16, same run; `evals/ringostar/reviews.json`, version 0.3):** the three
  agent marks are met; the founder's is open.
  (a) Met: delegation is 0 with "no agent runs" on all nine sessions without runs, `77bcfe4f`
  among them (and on the six reviews of single runs, P-005).
  (b) Met: 4 and 4 on `6f28dcef`, 4 and 4 on `7d4b47d0`; every evidence sentence names `[R]`
  labels and carries the count of runs.
  (c) Met: on all 10 trial sessions the other five scores are within 1 of a v0.2 review.
  (d) Open, **Founder:** read the delegation line of both sessions in
  `evals/local/ringostar/reviews/SUMMARY.md`.
  Both sessions got the same score in all four reviews, so this run says nothing yet about
  whether the score tells sessions apart.
