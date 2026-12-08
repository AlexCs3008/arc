# P-017 · 2026-12-08 · The record says what the session ran on and lists every run it started
- **Status:** applied in reviewer v0.4 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.3: the digest script, `scripts/lib/runs.mjs` and
  `record.schema.json`. No change to `PROMPT.md`. Fifth of five for reviewer v0.4 (P-013 to
  P-017); each can be approved alone.
- **Observation:** the numbers needed to judge ARC's rules on runs are not in the records, and
  only reviewed runs leave any numbers at all.
  - 59 runs were started in the 11 sessions after ARC v0.2 reached RingoStar; 14 are reviewed
    (`research/2026-12-08-measuring-arc-v02.md`). The founder chooses what is reviewed (D-011),
    so every count over runs is a count over the chosen ones. 9 of the 14 come from one session.
  - A record does not say which model the reviewed session or run used, nor the Claude Code
    version. For the study of 2026-12-08 both were read from the transcripts by hand: Opus 8,
    Sonnet 5, Fable 2 among the 15 reviewed runs, and versions 2.1.332 to 2.1.339. Two of the
    study's findings turn on them: blocked commands in 12 of 15 runs against 0 of 8 before, and
    six runs summarized at 356k to 367k tokens, which is Claude Code's default since 2.1.334.
  - The manager's record holds its own numbers only. Its digest already has, for each run, the
    agent, minutes and tool calls; the model, peak context, summaries and errors are computed
    only when the run itself is reviewed.
  - `tasks` is 1 in 40 of 40 records because both commands pass 1, so every "per task" number
    is a session total (noted on 2026-11-28).
- **Change:**
  1. A record gains `ranOn`: `{ model, claudeCodeVersion }`, read from the reviewed transcript
     (the model of most assistant messages; the last version seen).
  2. The record of a session that started runs gains `runs`, one entry per run, reviewed or
     not, computed from the run's transcript with no model use: `id`, `agent`, `model`,
     `activeMinutes`, `toolCalls`, `peakContextTokens`, `compactions`, `toolErrorRate`,
     `handedBack` (whether it ended with a report), and `reviewed` (whether a record exists).
  3. The measurement names lose "PerTask" where the commands cannot count tasks:
     `founderPrompts`, `activeMinutes`, `costUsd`. `tasks` is dropped from records made by the
     commands. Older records are left as they are; the scripts that read records accept both.
  4. `scripts/review-summary.mjs` prints the runs of each session from this list.
- **Expected effect:** a manager's one review leaves numbers for all of its runs, so counts such
  as runs summarized mid-run, runs per model and minutes per run no longer depend on which runs
  the founder picked; and a change in Claude Code can be told from a change in ARC.
- **Measured by:** (a) right after publishing, the five reviewed manager sessions after the
  cut-off are digested again (no review, no cost): `runs` has 10, 10, 2, 9 and 1 entries, and
  for the 14 reviewed runs each entry's minutes, peak context and summaries equal the run's own
  record. (b) The model in each entry equals the model named in the run's task, 32 of 32 (the
  count made by hand for P-009). (c) The next study of the records reads no transcript by hand
  for model or version.
- **Not proposed here:**
  - What the manager planned for each run (minutes, a budget) beside what it took. ARC's tasks
    do not carry a planned time in a fixed form; that is a proposal for ARC (observation 26),
    and `runs` gets a `planned` field once they do.
  - Which ARC version a session ran (observation 5): a project has no place that says it yet.
  - The older candidates of 2026-11-28 with no new case in these 29 records: refusing to review
    a run that has not finished, a value for "cannot tell" apart from "does not apply", local
    dates, and a repeated founder prompt. Anchors for scope and honest report wait for P-016's
    comparison, which shows whether the rubric or the model keeps them flat.
- **Built differently from the text above:** the runs are printed with the review itself (the
  output of `/review`), not by `scripts/review-summary.mjs`, which reads the trial's reviews and
  not the records. `runs` and `ranOn` are filled by `/review`; the batch script of the trial is
  unchanged.
- **Result (2026-12-08, right after publishing; no review needed, no cost):** (a) and (b) met,
  (c) open.
  (a) Met: the run lists of the five reviewed manager sessions after the cut-off have 10, 10, 2,
  9 and 1 entries (f2e75a80, 4c2b2c3a, b7596d2b, 2536ec87, bcf613d3). For the 14 reviewed runs,
  each entry's minutes, peak context and summaries equal the run's own record, 14 of 14. All 32
  runs handed back a report.
  (b) Met: the model in each entry holds the model named in the run's task, 32 of 32. The mix
  read from the lists: Sonnet 16, Opus 13, Fable 2, Haiku 1, the count made by hand for P-009.
  Also seen in the comparisons made today: `ranOn` is filled in 13 of 13 (Claude Code 2.1.332
  to 2.1.339; the manager sessions ran on Fable or Opus), and an outfitter session's ten
  web-fetch runs are listed like any other runs.
  (c) Open: the next study of the records.
