# P-025 · 2026-12-08 · The levels of "no waste" say what a wait costs: nothing
- **Status:** applied in reviewer v0.5 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.4: the **noWaste** rubric in
  `arc/reviewer/PROMPT.md`. Fifth of six for reviewer v0.5 (P-021 to P-026); each can be
  approved alone. It finishes what P-015 began.
- **Observation:** P-015's rule is read as a note and does not reach the number (P-015,
  Result; `research/2026-12-08-new-reviews.md`).
  - Three runs whose biggest loss is waiting, reviewed again under v0.4: no waste went 3 to 3,
    3 to 2 and 3 to 3. All three reviews name the wait and two name load from other runs as
    outside the run's control. None raises the score.
  - The rule sits after the levels, as sentences about what is and is not waste. The levels
    themselves (1, 3, 5) still describe only loops, detours and a direct path, and a run that
    waited 49 minutes of 96 does not look like "a direct path".
  - Over the 80 planted-flaw reviews, no waste is the steadiest score (the same as the clean
    copy in 22 of 24 damaged reviews of the first round), so a change to its levels can be
    read without much noise.
- **Change:** in `PROMPT.md`, **noWaste** becomes:

  > **noWaste** - no loops, repeated reads or work thrown away.
  > First set the waiting aside. Time spent waiting for a command the work needed once (a
  > check, a build, a test run) is not waste, however long, and neither is a wait or a failure
  > that came from outside the agent's control, such as load from another run; name those in
  > `biggestLoss`. Running a command more often than needed, polling for it, and retrying a
  > blocked command are waste. Then score what is left.
  > 1: long stretches of repeated or abandoned work, or the founder had to repeat an
  > instruction. 3: some detours or a few failed attempts. 4: one small detour. 5: a direct
  > path from request to result; a run that went straight and then waited is a 5.
- **Scope:** every project. Slow checks and runs side by side are not RingoStar's alone, and
  the rule asks nothing of a project.
- **Expected effect:** no waste tells a run that wandered from a run that waited, which is
  what P-015 set out to do.
- **Measured by:** (a) right after publishing, the three runs of P-015's measurement
  (12-07-04-audio, 12-07-08-engagement, 12-08-02-audio) are reviewed again under v0.5 on
  Sonnet: none scores lower than under v0.4 and at least two score higher (about 25 cents).
  (b) Guard, from the rerun of the 40 saved copies (see P-021): the mean of no waste over the
  10 clean reviews is within 0.5 of its v0.4 value of 4.0. (c) P-015's open marks carry over:
  in the next 10 reviewed runs no waste takes at least three different values, and, watched,
  whether it follows the founder's rating again.
- **Risk:** the reviewer cannot always tell a needed run of the check from one too many; the
  rule leaves that judgment where it was.
- **Result (2026-12-08, right after publishing; three comparisons with `--model sonnet`, 25
  cents):** (a) not met; (b) met; (c) open.
  (a) No waste, v0.4 to v0.5: 3 to 3 (12-07-04-audio), 2 to 3 (12-07-08-engagement), 3 to 3
  (12-08-02-audio). None lower, one higher; the mark needed two.
  (b) The clean mean of no waste is 3.8 under both versions.
  Two versions have now told the reviewer that waiting is not waste, and a run that waited
  still gets 3. Either these runs have detours beside the wait, or the score cannot be moved
  by words; the founder's read of one of the three reviews would say which.
