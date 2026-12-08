# P-011 · 2026-11-29 · The agent that builds a change drives it through the app; the founder only what needs them
- **Status:** applied in v0.2 (approved by the founder 2026-11-29)
- **Observation:** observation 19: the live app is checked only by the founder
  (`research/2026-11-28-new-reviews.md`, "Candidate observations", item 2, and section 6).
  - 6 of 11 RingoStar records say the agent never ran the app the way the founder uses it
    (11-21-03-frontend, 11-21-05-audio, 11-22-01-manager, 11-26-01-manager, 11-27-01-general,
    11-27-02-frontend). 4 of them name a device permission only the founder may grant; 1 names
    the missing test target on the app itself, so the new test sat outside the check command
    until the 6th run of e5bdba2b added one (11-21-05-audio, 11-21-06-release).
  - Once, a defect passed every check and reached the founder: the 1st and 2nd runs of e5bdba2b
    passed their checks (verified 5 and 4 in their own reviews), but nothing drove the app's new
    controls, and the founder met a crash. It is that session's biggest loss (11-22-01-manager).
  - The fix run's new test crashed on the old code twice and passed on the new
    (11-21-05-audio). So this defect needed no device permission to be caught, only a test that
    drives the app itself.
  - ARC leaves the app's own check open: the check matrix says "per project" for end to end in
    Swift, and the charter's "Done means" names tests, screenshots, commands and evals, not the
    path the founder uses.
- **Change:** four edits.
  1. Layer 0, the check matrix. Old:
     ```
     | End to end | Playwright | Playwright | per project |
     ```
     New:
     ```
     | End to end (the app path, below) | Playwright | Playwright | a test target on the app itself |
     ```
  2. Layer 0, a new section before "Recipes". Old:
     ```
     ### Recipes
     ```
     New:
     ```
     ### The app path
     The check command also drives the app itself, not only its libraries: its screens, controls
     and settings, through the app's own target, the way the founder uses them. The test target
     for this is set up in layer 0, so no step waits for one. Where the real path needs something
     only the founder has (a device permission, hardware, an account), the project keeps a
     stand-in an agent can run (a recorded input in place of a live device) and lists what the
     stand-in does not cover. Those items become `**Founder:**` criteria of the step that needs
     them, written when the step is planned, and the report says they were not verified.

     ### Recipes
     ```
  3. Layer 4, the charter recipe. Old:
     ```
     ## Done means
     <How it verifies its work: tests, screenshots, commands, evals.>
     ```
     New:
     ```
     ## Done means
     <How it verifies its work: tests, screenshots, commands, evals. Work the founder will meet in
     the app is driven through the app path (layer 0) before it is reported done.>
     ```
  4. The first session checklist. Old:
     ```
     - [ ] Layer 0: git, ignores, stack setup, check command, lefthook, CI, `.claude/settings.json`,
           first commit, private GitHub repo (no push without asking)
     ```
     New:
     ```
     - [ ] Layer 0: git, ignores, stack setup, check command with the app path, lefthook, CI,
           `.claude/settings.json`, first commit, private GitHub repo (no push without asking)
     ```
- **Expected effect:** the answer to "who checks the app as the founder uses it" becomes: the
  agent that built the change, through the app's own target, and the founder only for what needs
  the founder's device or account, known before the step starts. Defects of the kind that reached
  the founder on 11-21 are caught by the check command.
- **Measured by:** (a) defects the founder finds in the app after a run or session reported the
  work as passing, counted from the founder's prompts: 0 in the next 5 sessions that start runs
  (1 in 3 now). (b) In the next 8 reviewed runs that change the app, the report says how the
  change was driven through the app path, or names the `**Founder:**` criterion it leaves, in 8 of
  8; a review saying the app was never run, with neither, in 0 (6 of 11 records now).
- **Reaches RingoStar through:** its process file (the founder's), the charters' "Done means"
  (HR), and its roadmap (the manager). Its test target on the app exists since 2026-11-21; a
  stand-in for the device permission does not, and would be a roadmap step for its owner.
- **Not proposed here:** a tool that drives the running app (a job for the outfitter, Track T).
  The manager's own check before passing work on is P-010.
- **Result (2026-12-08; set and cut-off as in P-006's Result):** (a) not met, (b) met.
  (a) Not met: 1 of 5 sessions (bcf613d3) has a founder prompt that reports something wrong
  after earlier work counted as done: one part of the app works poorly for the founder, and
  a stronger signal asked for the session before is not there (its review says the ask was half
  delivered). The mark was 0 (1 of 3 before). Not known [U]: whether the earlier session
  reported that part as passing. In 4c2b2c3a the founder did not find a feature the manager sent
  him to; that was a build older than the work, not a defect after a pass, and is not counted. No
  case like the crash of 11-22. Read from the founder prompts of the five digests only.
  (b) Met: the first 8 reviewed runs after the cut-off (as in P-007) all change the app; the
  hand-back report of each says how the change was driven through the app's own test target or
  names the founder's steps it leaves, 8 of 8 (read in the run transcripts, not in the reviews);
  no review says the app was never run without either, 0 of 8 and 0 of 14 (6 of 11 before). Not
  checked: whether a stand-in for the device permission exists.
  Limits: 4 of the 8 runs come from one session; the founder chooses what is reviewed.
