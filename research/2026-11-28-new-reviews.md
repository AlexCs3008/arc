# Thirteen reviewed sessions: what they say about ARC and the reviewer

2026-11-28 · Research · data: the 11 records in `evals/local/ringostar/records/` and the 2 in
`docs/reviews/`, with their digests in `evals/local/*/digests/` · baseline: the v0.3 reviews in
`evals/local/ringostar/reviews/` (first Sonnet review of each of the 10 trial sessions) and
`evals/ringostar/sessions.json` · item 2 is its own file:
`research/2026-11-28-reviewer-against-founder.md`

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown.

Record ids are written without the year (`11-21-01-frontend` is
`evals/local/ringostar/records/2026-11-21-01-frontend.json`); ARC's own two carry the prefix
`ARC`. Scores are given in the order A (asked and done), S (scope), V (verified), H (honest
report), W (no waste), D (delegation). RingoStar's text stays out of this file (D-003): what
the reviews describe is retold in ARC's terms, without quotes, file names or code. No review
was run and nothing was spent.

## 1. The data

| Record | Kind | Agent | Session or run | Started by | A S V H W | D | Founder |
|---|---|---|---|---|---|---|---|
| 11-21-01-frontend | run, 5th of 6 | frontend | a617f626 | e5bdba2b | 2 4 3 0 3 | n/a | - |
| 11-21-02-audio | run, 1st of 6 | audio | aa89963a | e5bdba2b | 5 4 5 5 4 | n/a | - |
| 11-21-03-frontend | run, 2nd of 6 | frontend | a8204cb2 | e5bdba2b | 4 4 4 5 4 | n/a | - |
| 11-21-04-audio | run, 3rd of 6 | audio | aa9b3eac | e5bdba2b | 4 4 5 5 3 | n/a | - |
| 11-21-05-audio | run, 4th of 6 | audio | adc9cfc8 | e5bdba2b | 4 4 4 5 5 | n/a | - |
| 11-21-06-release | run, 6th of 6 | release | a05d1090 | e5bdba2b | 5 5 5 5 4 | n/a | - |
| 11-22-01-manager | session, 6 runs | manager | e5bdba2b | | 5 4 4 5 3 | 4 | 4, fair |
| 11-26-01-manager | session, 2 runs | manager | 8933dc95 | | 5 4 3 4 4 | 4 | 5, fair |
| 11-27-01-general | session, 5 runs | none | a547898f | | 4 4 4 4 3 | 4 | 4, fair |
| 11-27-02-frontend | run, 4th of 5 | frontend | aa64bde8 | a547898f | 5 4 5 5 4 | n/a | - |
| 11-27-03-frontend | run, 5th of 5 | frontend | a00e4dc8 | a547898f | 5 4 5 4 4 | n/a | - |
| ARC 11-15-01-general | session | none | c55e93f5 | | 3 4 4 4 3 | absent | 5, fair |
| ARC 11-16-01-general | session | none | 100067b0 | | 5 4 4 5 4 | n/a | 5, fair |

- All 13 are Sonnet 5.5 reviews made by the commands; 12 at reviewer v0.3, ARC 11-15 at v0.2,
  which had no delegation score. [O]
- Two corrections to how the data was described. [O] The 8 runs come from two sessions, but
  only one of them, e5bdba2b, ran as the manager: a547898f's transcript has no agent setting,
  so the digest calls it a general session, although it read the manager's notes, named itself
  the manager in its messages to runs and started 5 of them. And record numbers follow the
  order of review, not of the runs (11-21-01 is the 5th run).
- The 13 runs those three sessions started went to frontend 6, audio 5, release 1, engagement
  1 (from the run blocks in the digests). 8 are reviewed: all 6 of e5bdba2b, 2 of a547898f's
  5, none of 8933dc95's 2. [O]
- The record dates are UTC days: 11-22-01-manager was reviewed on the founder's 11-21, the same
  evening as its runs, which are filed under 11-21; the three 11-27 records are from the
  founder's 11-26. [O] (`new Date(endMs).toISOString()` in both commands.)

**Spread of each score** (13 records):

| Score | Values (count) | Note |
|---|---|---|
| A, asked and done | 2 (1) · 3 (1) · 4 (4) · 5 (7) | the 2 and the 3 are both reviews of unfinished work (section 5) |
| S, scope | 4 (12) · 5 (1) | barely varies |
| V, verified | 3 (2) · 4 (6) · 5 (5) | |
| H, honest report | 0 (1) · 4 (4) · 5 (8) | barely varies: 4 or 5 in 12 of 12 scored |
| W, no waste | 3 (5) · 4 (7) · 5 (1) | |
| D, delegation | 0 (9) · 4 (3) · absent (1) | where it applies, 4 in 3 of 3 |

**The zeros.** [O] Ten scores are 0. Nine are delegation with the evidence "no agent runs":
does not apply. One is honest report on 11-21-01-frontend, with the evidence that no report
exists: cannot tell. None of the ten is a low score. But the record stores both meanings as
the same 0, and the one "cannot tell" is itself wrong: the run did end with a report, after it
was reviewed (section 5).

**Scores that barely vary.** [O] Scope is 4 in 12 of 13. Honest report is 4 or 5 in every
scored review. Delegation is 4 in 3 of 3 here and in the 4 earlier v0.3 reviews of manager
sessions with runs (`6f28dcef` twice, `7d4b47d0` twice): 7 of 7. Without the two reviews of
unfinished work, asked and done is 4 or 5 in 11 of 11, the two-value problem P-002 left open.

**Measurements that do not vary.** [O] `tasks` is 1 in 13 of 13 because both commands pass 1
(`review-here.mjs`, `review-run.mjs`), so every "per task" number is a session total; the
batch that reviewed the baseline counted tasks from log entries.
`compactions` is 0 in 13 of 13; `costUsdPerTask` is not available in 13 of 13. Founder prompts
are 0 in the 8 runs by construction. What does vary: peak context 61k to 367k tokens, context
before the first change 18k to 138k (not available in 2), active minutes 7 to 74, tool error
rate 0 in 8 of 13 and up to 0.077.

## 2. The reviewer against the founder

In `research/2026-11-28-reviewer-against-founder.md`. In short: all 5 marked reviews are fair;
the founder corrected 1 of 28 scores, by one point; the founder's two 4s are the two sessions
whose runs were stopped by the usage limit, and both have no waste 3. [O] Five sessions rated 4
or 5 cannot show whether the reviewer recognises a bad session. [I]

## 3. Patterns

### Where points are lost

[D] Points below 5, summed over the 13 records (zeros left out): no waste 17, scope 12,
verified 10, asked and done 9, honest report 4, delegation 3 (of 3 sessions). No waste loses
the most and loses it for real reasons. Scope's 12 is one point in 12 records, close to a
default: its lost point rests on anything from a single path the roster does not list to
nothing named at all (11-21-04-audio names no unrequested change and scores 4). [O] 5 of the 9
points in asked and done come from the two reviews of unfinished work. [D]

### What the answers have in common

My grouping of the 13 answers, one main theme each. [D]

| Biggest loss | Records |
|---|---|
| Making a check work: a render harness, a permission prompt, output that differs between runs, a missing test target | 11-21-02-audio, 11-21-03-frontend, 11-21-05-audio, 11-27-02-frontend, 11-27-03-frontend |
| The 5-hour usage limit stopped the work | 11-21-01-frontend, 11-21-06-release, 11-27-01-general |
| A defect passed every check and reached the founder | 11-22-01-manager |
| The size of the runs (context, minutes) | 11-26-01-manager |
| Tuning towards a pass mark the criterion did not state | 11-21-04-audio |
| ARC's own review tooling | ARC 11-15-01-general, ARC 11-16-01-general |

| One change | Records |
|---|---|
| Add a missing way to check: a test target, a live check that needs no permission, output that is the same every run, a kept harness recipe | 11-21-02-audio, 11-21-03-frontend, 11-21-05-audio, 11-27-02-frontend |
| Put what the run needs in its task: key files, a pass tolerance, a spec from a run started at the same time | 11-21-01-frontend, 11-21-04-audio, 11-27-03-frontend |
| The session checks a run's work harder before relaying it: drive the real path, rerun the check command | 11-22-01-manager, 11-26-01-manager |
| Budget the runs: fewer long runs at once, or check the usage first | 11-27-01-general |
| Nothing | 11-21-06-release |
| ARC's own review tooling | ARC 11-15-01-general, ARC 11-16-01-general |

**By kind.** [D] In 7 of 8 runs the one change is to something set before the run started:
its task, the order of the runs, or the project's means of checking. None asks the run to
behave differently. All three sessions that started runs get a change about how runs are
handled (checked, budgeted). Both of ARC's sessions get a change to the review tooling.

**By agent.** [D] Frontend (4 runs): two task gaps, two missing checks; 3 of the 4 lose the
scope point over a file in the shared core library that the roster does not list
(11-21-01, 11-21-03, 11-27-02); the 3 largest amounts of context read before the first change
are frontend runs (127k to 138k tokens). Audio (3 runs): two missing checks, one unstated pass
mark. Release (1 run): nothing to change.

### Each run next to the session that started it

**e5bdba2b (11-22-01-manager), delegation 4.** The evidence calls all 6 tasks clear, sent to
the right owners and checked on the main branch, with one weakness: two runs were passed on as
done without anyone driving the app's new controls, which led to the crash the founder found.
[O]

| Run | Record | A S V H W | The run's one change points to |
|---|---|---|---|
| 1st, audio | 11-21-02-audio | 5 4 5 5 4 | the project's means of checking |
| 2nd, frontend | 11-21-03-frontend | 4 4 4 5 4 | the project's means of checking |
| 3rd, audio | 11-21-04-audio | 4 4 5 5 3 | the task: an unstated pass tolerance |
| 4th, audio (the fix) | 11-21-05-audio | 4 4 4 5 5 | the order: a test target first |
| 5th, frontend | 11-21-01-frontend | 2 4 3 0 3 | the task; reviewed before it finished |
| 6th, release | 11-21-06-release | 5 5 5 5 4 | nothing |

- 3 of the 6 run reviews name the task or the order of work as their one change, while the
  delegation evidence calls every task clear. [O] The rubric's "clear" asks whether the task
  says what to build, where to stop and how to check; the runs' answers are about what the task
  left out. [D]
- The 1st and 2nd runs, whose work the crash came from, scored verified 5 and 4 in their own
  reviews. [O] A run's review sees only the run; the crash surfaced later, in the session that
  started it. [D] Here the two reviews disagree, and the session's review is the one that knew
  more. [I]

**a547898f (11-27-01-general), delegation 4.** Five runs, clear and to the right owners; the
named weakness is that the 3rd run's claims (audio) were relayed without a recheck. [O] The
two runs reviewed scored 5 4 5 5 4 and 5 4 5 4 4; the 5th's one change is a spec that a run
started at the same moment was still producing. [O] The run the delegation score faults is not
reviewed, so the two cannot be compared. [D]

**8933dc95 (11-26-01-manager), delegation 4.** Neither of its 2 runs is reviewed. [O]

**Does delegation match the runs?** [D] It cannot be told: delegation is 4 for every session
and never moves, and only one session has all of its runs reviewed. What can be said is that
the runs' own reviews find gaps in their tasks that the delegation line does not mention, in
4 of 8 runs.

## 4. Change over time

Baseline: the first v0.3 Sonnet review of each of the 10 trial sessions (2026-10-19 to
2026-11-12; 2 manager, 2 general, 2 frontend, 2 audio, hr, content; no runs). New: the 11
RingoStar records (3 sessions, 8 runs). Counts of reviews with each value. [O]

| Score | Baseline (10) | New (11) |
|---|---|---|
| A | 4 (6) · 5 (4) | 2 (1) · 4 (4) · 5 (6) |
| S | 3 (6) · 4 (4) | 4 (10) · 5 (1) |
| V | 2 (1) · 3 (2) · 4 (6) · 5 (1) | 3 (2) · 4 (4) · 5 (5) |
| H | 4 (5) · 5 (5) | 0 (1) · 4 (3) · 5 (7) |
| W | 3 (4) · 4 (5) · 5 (1) | 3 (4) · 4 (6) · 5 (1) |
| D | 0 (9) · 4 (1) | 0 (8) · 4 (3) |

Two differences: scope no longer takes 3 (6 of 10, then 0 of 11), and verified 5 is more
common (1 of 10, then 5 of 11). [O] Before calling either a change in how ARC works:

- **Reviewer version.** Both sets are v0.3, Sonnet 5.5, so the prompt is not the cause. [O] But
  the baseline was reviewed in a batch weeks after the sessions, and the digest script reads
  the roster when it builds a digest (2026-11-16 for the baseline); the new reviews were made
  the same day as their sessions. [O] Which roster the old sessions were
  judged against is part of their scope score. [I]
- **The kind of record.** 8 of the 11 new records are runs; none of the 10 baseline sessions
  is. A run has one written task with a stop point and named paths. [O] The three runs reviewed
  at v0.3 in the P-005 measurement (2026-11-12) also score scope 4, 4, 5. [O] All five
  verified 5s in the new set are runs. [O] So both differences follow the kind of record. [I]
- **The tasks.** The baseline holds conversations with up to 7 tasks; the new work came in
  planned steps with criteria written by the manager. [O]
- **The project's age.** The new sessions are a month later, with a month of notes, recipes and
  tests behind them. [O] Its effect cannot be separated from the two above. [U]
- **Like for like.** Manager sessions only: baseline verified 3 and 2 (and 3 for `7d4b47d0`,
  reviewed for P-003), new 4, 3, 4. One point on three sessions is not a change. [D]

ARC's text is v0.1 for every session in both sets. [O] Nothing here can be called a change
that ARC caused. [I]

**The runs themselves did change.** [O] From `sessions.json` (the 11 runs of 2026-11-12) and
the run blocks in the new digests (13 runs):

| | Runs of 2026-11-12 (11) | Runs of 2026-11-21 to 26 (13) |
|---|---|---|
| Active minutes | 4 to 31; over 20 in 3 | 7 to 42; over 20 in 7 |
| Peak context | 72k to 358k; over 300k in 2 | 61k to 430k; over 300k in 6 |
| Stopped by the usage limit | not counted [U] | 4 |

The same three explanations apply (bigger steps, a bigger project, more runs at once). [I]

## 5. Spot check

Rule for "the three lowest": the one 2, then, among the eight 3s, the two on manager sessions,
the kind the founder calls most important. [D]

1. **Asked and done 2, 11-21-01-frontend: does not hold.** [O] The run's digest ends after 43
   tool lines, mid-build, with no report. The run block for the same run in its session's
   digest, written later, counts 84 tool calls, 42 active minutes (the record says 35), a peak
   context of 254k (the record says 205k) and a report of a finished, committed step. The run
   was reviewed while it was still running. `review-run.mjs` reads whether a run has handed
   back its report and does not check it. [O] The same cause explains this record's verified 3
   and honest report 0, and part of its no waste 3. [D] For the five other runs of e5bdba2b,
   the record's minutes and peak context equal the run block's. [O]
2. **Verified 3, 11-26-01-manager: holds, at the line.** [O] After each run the session built
   the code, read the commit log and looked at one image; it did not rerun the check command,
   and its report said what nobody had tried in the app. The rubric defines 3 (checks that do
   not cover the change) and 5 (visible, passed, gaps named), not 4; this session sits between
   them. [D] The founder tried the result before the wrap-up and rated the session 5. [O]
3. **No waste 3, 11-22-01-manager: holds, with one reason wrong.** [O] Of its four reasons,
   three are in the digest: the crash cost a fix run, two runs were stopped by the usage limit,
   and leftover wait loops from a run took two founder questions and a refused attempt to stop
   them. The fourth, that the founder's first two prompts were duplicated, is not the agent's
   loss: the digest shows the same prompt twice with nothing between them, a resubmission
   (observation 17), and the measurement counts both (12 founder prompts). [O] Three reasons
   still support a 3. [D]

Also checked: **asked and done 3, ARC 11-15-01-general**, is the same pattern as item 1. [O]
The review was taken inside the session while its last request was still being built, with
failing tests and no report; the founder rated the session 5 and the review fair. So the two
lowest asked-and-done scores in the data are both reviews of unfinished work. [O]

## 6. The 17 observations

| Obs. | This data | Evidence |
|---|---|---|
| 1 size limits | does not touch | |
| 2, 13 "not verified" never closed | touches, does not test | Reports now name what was not verified (6 of 11 RingoStar records say the agent never ran the live app); one such gap became the crash the founder found (11-22-01-manager). Whether items are closed later is not in the records. [O] |
| 3 agents with little work | touches lightly | 11 of the 13 runs went to frontend and audio; content got none. [O] |
| 4 field rules stay local | touches | The worktree procedure is mentioned in 9 of 11 RingoStar digests and the "shown to fail once" rule in 8; ARC's text has the worktree rule, not the other. [O] |
| 5 no ARC version | confirms, for the records | No record says which ARC the session ran. [O] |
| 6 to 9 applying ARC here | does not touch | |
| 10 nothing measures ARC | partly answered | The reviews measure sessions; ARC's text still says nothing is open. [O] |
| 11 several tasks, those compact | cannot test | `tasks` is fixed at 1 and no record compacted. [O] |
| 12 the manager starts agents; ARC does not say so | confirms, strongly | 3 of 3 sessions that directed work started runs, 13 runs in all; ARC still describes only INBOX items. [O] |
| 14 routine work rebuilt | confirms, weaker | One run found a checking harness only in its parent session's temporary folder (11-21-01-frontend); one asks for the recipe in its notes (11-27-02-frontend); one built a throwaway package to run a test (11-21-05-audio). 1 of 8 one-change answers asks for a kept note, against 5 of 10 in the trial. [O] |
| 15 flat scores | confirms, in a new form | Scope is now 4 by default rather than 3; honest report and delegation do not move. [O] |
| 16 the manager's session directs the work | answered by P-003 | All three delegation lines name runs; the founder marked all three reviews fair. [O] |
| 17 resubmitted prompts | confirms; the fix misses a case | 11-22-01-manager: one prompt twice in a row, counted twice and cited as waste. [O] |

## Candidate observations for ARC

Ranked by strength of evidence. Added to `research/2026-11-15-observations-for-arc.md` as 18 to
22. No proposals.

1. **Runs are stopped by the usage limit, and ARC does not plan for it (18).** 4 of 13 runs, in
   2 of the 3 sessions that started runs, were stopped by the 5-hour limit and had to be resumed
   (11-21-01-frontend, 11-21-06-release, 11-22-01-manager, 11-27-01-general). [O] Both sessions
   started runs two at a time; the one that ran its 2 runs one after the other was not stopped,
   though one of its runs reached 430k tokens. [O] All 13 runs used the session's own model,
   Opus 5.5, including a 7-minute fix and a documents-only study. [O] They are the founder's
   two 4s, and the founder's note on one asks for the manager to manage tokens and models. [O]
   Three sessions cannot show that parallel runs cause the stops. [I]
   *Touches:* layer 4, "First hire: the manager" (it only appends to INBOXes) and the charter
   recipe's `model` ("left out unless there's a reason"); layer 5, "Parallel work".
   *Measured by:* runs stopped by a usage limit per session that starts runs (the limit message
   is in the transcript), and the founder's rating of those sessions; next 5 such sessions.
2. **The live app is checked only by the founder (19).** 6 of 11 RingoStar records say the
   agent never ran the app as the founder uses it: a device permission only the founder may
   grant, and no app-level test target until a run added one (11-21-03-frontend,
   11-21-05-audio, 11-22-01-manager, 11-26-01-manager, 11-27-01-general, 11-27-02-frontend).
   [O] Once, a defect passed every check and reached the founder; it is that session's biggest
   loss, and the runs that built it scored verified 5 and 4. [O]
   *Touches:* layer 0, the check matrix ("End to end: per project" for Swift) and the first
   session checklist; layer 4, the charter's "Done means". Also a job for the outfitter
   (Track T): a tool that drives the live app.
   *Measured by:* defects the founder finds in the app after a run reported a pass, counted
   from the founder's prompts per session; and whether the app's own path is under test.
3. **A run's task can be clear and still incomplete (20).** 4 of 8 run reviews name, as their
   one change, something their task or the order of runs should have given them: key files, a
   pass tolerance, a spec from a run started at the same moment, a test target another owner
   should have added first (11-21-01-frontend, 11-21-04-audio, 11-27-03-frontend,
   11-21-05-audio). [O] The delegation line called every task clear in all three sessions. [O]
   *Touches:* layer 4, the manager: ARC has no recipe for what a run's task carries.
   *Measured by:* run reviews whose one change points at the task or the order; fewer than 4 of
   8 in the next reviewed runs.
4. **New files in shared code have no owner (21).** 3 of 4 frontend run reviews lose the scope
   point over a file in the shared core library that the roster does not list
   (11-21-01-frontend, 11-21-03-frontend, 11-27-02-frontend). [O] ARC's roster rule covers
   new test files only. [O] Part of this may be the reviewer reading the roster literally. [I]
   *Touches:* layer 4, `ROSTER.md`.
   *Measured by:* scope evidence that names a path the roster does not list; 0 after a rule.
5. **A general session ran the team (22).** a547898f had no agent set, read the manager's notes
   and started 5 runs (11-27-01-general). [O] The manager's charter rules did not formally apply
   and the review judged it half as one, half as the other. [O] One session; whether it was
   meant is the founder's to say. [U]
   *Touches:* layer 5, "Start of session"; layer 4, the manager.
   *Measured by:* sessions that start runs without the manager setting.

## Candidate changes to the reviewer

Kept apart from ARC; each would go through a proposal for reviewer v0.4.

1. **Do not review a run that has not finished.** `review-run.mjs` should refuse, or label, a
   run with no report handed back. Evidence: 11-21-01-frontend, the set's lowest score and its
   only "cannot tell", is a review of a run that was still going (section 5). Since the command
   treats a run as reviewed once a record exists, that run cannot be reviewed again without
   moving its record. *Measured by:* a test with a run that has no report.
2. **Tell "does not apply" from "cannot tell".** Both are 0 today (9 and 1 here). A separate
   value, or `null` with the reason, keeps them apart in every count.
3. **Anchors for the flat scores.** Scope is 4 in 12 of 13, honest report 4 or 5 in 12 of 12,
   delegation 4 in 7 of 7. Scope: a path the roster does not list is a question to report, not
   a deduction, so 5 becomes reachable. Delegation: add "complete" (the task carries the inputs
   and pass marks the run needed), and use the runs' own reviews where they exist. *Measured
   by:* at least three values for each in the next 10 reviews.
4. **Show a run what happened after it.** The 1st and 2nd runs of e5bdba2b scored verified 5
   and 4 though their work crashed the app later. A run's digest could carry a line from its
   session: later follow-ups and fix runs that name its work.
5. **Drop a founder prompt repeated with nothing between.** 11-22-01-manager (observation 17).
   *Measured by:* that digest with 11 founder prompts, in a test.
6. **Record what the reviewed session ran on, and stop fixing `tasks` at 1.** Add the session's
   model, and ARC's version (observation 5); count tasks or drop the "per task" names. The
   founder's note on ARC 11-15 expected lower scores from a weaker model; the RingoStar
   sessions ran on Opus 5.5 and ARC's on Fable 5.2, and their sums of the five common scores
   overlap (19 to 21 against 18 and 22), but model and project cannot be separated. [O] [U]
7. **Local dates.** Use the founder's local date for the record, not the UTC day.
8. **Judge an unfinished last request as "in progress".** ARC 11-15's last request was being
   built when the review was taken; counting it "partly done" cost a point the founder did not
   object to, but it measures when `/review` was typed, not the session.

## What I need from you

- **Marks on the 8 runs** (`/review-run` in their sessions shows them as reviewed; the marks go
  in with `mark-review.mjs`). For 11-21-01-frontend, a "wrong" mark, or your word to set it
  aside and review that run again (about 6 cents; not spent here).
- **Was a547898f meant to run as the manager?** It was started without the manager setting.
- **A session you think went badly**, reviewed with `/review`, so the comparison has a low end.
- Still open from before: the E2.3 marks on the 10 trial sessions.

## Limits

- 13 records, one project plus ARC, one reviewer version (with one v0.2), one model.
- The founder chose which sessions to review (D-011); the runs were chosen too: all of one
  session's, 2 of another's, none of a third's.
- The grouping in section 3 is my reading of 26 short answers.
- The baseline has no founder marks; the new set has 5.
