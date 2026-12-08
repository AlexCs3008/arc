# P-010 · 2026-11-29 · The manager checks a run's work before passing it to the founder
- **Status:** applied in v0.2 (approved by the founder 2026-11-29)
- **Set:** fifth of five on how the manager runs agents (P-006 to P-010). Placed in the section
  P-006 creates; without P-006 it lands at the end of the manager's part of layer 4.
- **Observation:** the delegation line of all 3 sessions that started runs names a gap in how
  the session checked its runs' work before telling the founder (records in
  `research/2026-11-28-new-reviews.md`, section 3, "Each run next to the session that started it").
  - e5bdba2b (11-22-01-manager): two runs were passed on as done without anyone driving the app's
    new controls. The founder met a crash in the next hour, which cost a 7-minute fix run. The
    runs that built the work scored verified 5 and 4 in their own reviews (11-21-02-audio,
    11-21-03-frontend): a run's own checks did not cover how its work met the rest of the app.
  - 8933dc95 (11-26-01-manager): the session built the code, read the commit log and looked at
    one image; it did not rerun the check command. Verified 3.
  - a547898f (11-27-01-general): the check command was run after each run, but one run's numbers
    were relayed without a recheck.
  - The one change of 11-22-01-manager and of 11-26-01-manager both ask for this. ARC has no rule
    for it: the manager "works only in Discuss, Research and Plan modes", and the end-of-step
    report is written for an agent that built the work itself.
- **Change:** a paragraph at the end of "Running agents" (P-006), before "Charter recipe". Old:
  ```
  ### Charter recipe
  ```
  New:
  ```
  **Before passing it on.** When a run reports, the manager checks before telling the founder:
  the run's commits are on the main branch, the check command passes there (run by the manager),
  and the change the founder will meet first is looked at the way the founder will meet it (a
  render, the page, the app path). Its message to the founder says, for each run, what the
  manager checked itself (the command, or what it looked at), what it repeats from the run's
  report without checking, and what nobody has checked, with the steps for the founder.

  ### Charter recipe
  ```
- **Expected effect:** "done" from the manager means the manager has seen it; a claim it could
  not check reaches the founder labelled as the run's claim, and what only the founder can try
  arrives with steps instead of being met by surprise.
- **Measured by:** in the reviews of the next 5 sessions that start runs: (a) verified is at least
  4 in each (4, 3 and 4 now); (b) the delegation evidence names work passed on without the
  manager's own check in at most 1 (3 of 3 now); (c) the session's messages that report runs
  carry the three parts (checked by the manager, the run's claims, not checked) in 5 of 5, read
  in the digests.
- **Reaches RingoStar through:** its manager charter (HR, the founder's step), as P-006.
- **Not proposed here:** who drives the app as the founder uses it; that is P-011, and "the app
  path" above refers to it. Showing a run's review what happened after it (the same study,
  reviewer change 4).
- **Result (2026-12-08; set and cut-off as in P-006's Result; the five manager reviews 12-02-01,
  12-03-01, 12-04-01, 12-08-01, 12-08-05):** (a) met, (b) met narrowly, (c) partly met.
  (a) Met: verified is 4 in all 5 (4, 3 and 4 before).
  (b) Met on the narrow reading: the delegation evidence names work passed on without the
  manager's own check in 1 (12-03-01: a merge pushed before its check result was read, some audio
  claims only partly rechecked); 3 of 3 before. On a wide reading, adding the verified lines, it
  is 4 (12-02-01 and 12-08-01 name partial rechecks; 12-08-05 names one claim passed on but
  labelled as not checked, which is what the rule asks).
  (c) Partly met: all 5 sessions have messages that carry the three parts (4, 7, 2, 6 and 1
  messages with the labelled form in the transcripts), but not every message that reports a run
  does: short merge notes in f2e75a80 and 2536ec87 have none.
  Limits: the review of a manager's checks is one reviewer reading the manager's own labels; the
  founder chooses what is reviewed.
