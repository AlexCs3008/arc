# Measuring ARC v0.2: the "Measured by" of P-006 to P-012

2026-12-08 · Research · data: the 40 records in `evals/local/ringostar/records/` (29 new since
2026-11-29) and their digests in `evals/local/ringostar/digests/`; RingoStar's transcripts and
git history, read only · the working behind the **Result** lines of
`arc/proposals/P-006-*.md` to `P-012-*.md`

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown.

Record ids are written without the year (`12-03-02-audio` is
`evals/local/ringostar/records/2026-12-03-02-audio.json`). Scores are in the order A (asked and
done), S (scope), V (verified), H (honest report), W (no waste), D (delegation). RingoStar's text
stays out of this file (D-003): numbers, ids and agent names only. No review was run and nothing
was spent; every count below comes from files that already existed.

## 1. The cut-off and the sets

- [O] RingoStar's manager charter carried the runs rules, and its roster carried the new-file
  rule, from one HR commit: 2026-11-29 12:35 (UTC-5), 17:35 UTC. The charter before it had no
  runs section. A second charter change on 2026-12-01 added a toolkit, a third on 2026-12-06
  touched other charters; the roster changed on 2026-12-01 to 12-07 as agents added rows.
- [O] 0fda4739 (record 11-29-01) started its one run at 16:32 UTC (11:32 local), 63 minutes
  before that commit, and its Agent call had no model. So it is before the cut-off. Its run
  (11-29-02-frontend, a29207ab) is also out of every set below.
- [O] After the cut-off, 11 sessions started runs (Agent calls to role agents, launched without
  error, web fetch helpers left out): 3de6c3fd (2026-11-29, 6 runs), b74254c9 (12-01, 5),
  7afb1488 (12-01, 3), f2e75a80 (12-02, 10), 4785a7f5 (12-02, 2), 4c2b2c3a (12-03, 10), b7596d2b
  (12-03, 2), a69bac51 (12-04, 8), fe801d4c (12-06, 3), 2536ec87 (12-07, 9), bcf613d3 (12-08, 1):
  59 runs.
- [O] Only 5 of the 11 are reviewed: f2e75a80 (12-02-01-manager), 4c2b2c3a (12-03-01-manager),
  b7596d2b (12-04-01-manager), 2536ec87 (12-08-01-manager) and bcf613d3 (12-08-05-manager). They
  started 32 runs: 10, 10, 2, 9, 1. A third Agent call of b7596d2b was rejected by the founder
  and sent again; it is not a run.
- [I] "The next 5 sessions that start runs" taken by time would be 3de6c3fd, b74254c9, 7afb1488,
  f2e75a80 and 4785a7f5, of which one is reviewed. The marks are read from reviews and digests,
  so this study measures the five reviewed ones and says so in each Result. The founder chooses
  what is reviewed (D-011); this is a selection effect that cannot be removed from these data.
- [O] The reviewed runs after the cut-off, 14, in record order: 12-03-02-audio, 12-03-03-audio,
  12-03-04-audio (all started by 4c2b2c3a), 12-04-02-frontend (b7596d2b), 12-07-03-frontend,
  12-07-04-audio, 12-07-05-audio, 12-07-06-release, 12-07-07-audio, 12-07-08-engagement,
  12-08-02-audio, 12-08-03-frontend, 12-08-04-frontend (all 2536ec87), 12-08-06-frontend
  (bcf613d3). None of f2e75a80's 10 runs is reviewed. 9 of the 14 come from one session.
- [D] "The next 8 reviewed runs" are the first 8 of those 14 in record order, which is the order
  of review: the first 8 up to 12-07-06. Ordered by the start of the run instead, the first 8
  contain 12-07-07 in place of 12-07-04; each mark below gives the same verdict either way.
- [O] Confound: the founder's plan changed on 2026-12-03 (the first message of 4c2b2c3a: usage at
  0 percent for both the 5-hour window and the week, after the day before ended at 94 percent
  of the week; the founder then says not to put much emphasis on usage). f2e75a80 is the only
  one of the five before it.

## 2. P-006: the manager starts runs

**(a) Charter describes runs.** [O] The charter's runs section covers the same ground as ARC's
"Running agents": started only when the founder says so, background, in its own worktree and
branch, no view of the manager's conversation, a stopped run resumed with a message and never
started again; and adds the task, how many at once, the model, the usage limit, merging one at
a time and the check before passing on. [O] It does not say that the founder can open a run and
type into it. [D] Met, on the day of publication.

**(b) Next 5 sessions.**
- [O] Task names one roster owner: all 32 runs are role agents of the roster (audio 10, frontend 9, engagement 5,
  content 4, release 2, storyteller 2; from the run transcripts' metadata) and each task opens by
  naming its agent. [D] 32 of 32.
- [O] Runs stopped before the report: 1, the audio run of f2e75a80 at the 5-hour limit
  (14:52 UTC on 2026-12-02, in the run's own transcript and the manager's). It was resumed with a
  message to the same run (follow-up in the digest) and finished and reported. [O] A second stop
  of the same run, by the founder, was also followed by a resume by the founder. [D] 1 of 1.
  [O] 32 runs, 32 distinct run transcripts: none started again.
- [O] Unfinished work in the main checkout: 0 edit calls of the 32 run transcripts name a path in
  the main checkout; all name the run's worktree. [U] Shell writes were not checked, but the
  reviews of several runs describe a guard that blocked shell commands outside the worktree.
  [D] 0 of 32.
- [D] Met on all three, on one stop. The earlier counts (13 of 13, 4 of 4, 1 in 13) were from
  runs that ran before the rule; the change is that the charter now tells the manager.

## 3. P-007: what a run's task carries

**(a) The one change in the next 8 reviewed runs.** [O] The 14, with where each one-change
answer points:

| Record | One change points at | Counted |
|---|---|---|
| 12-03-02-audio | the task: which paths the worktree allows, a ready sweep script | task |
| 12-03-03-audio | the task: which criteria may stay unmet; the same paths | task |
| 12-03-04-audio | the task: where scratch outputs may be read; what "found" means | task |
| 12-04-02-frontend | the task: split the step into two or three | task |
| 12-07-03-frontend | the task and the order of runs: when to fill evidence hashes; a quiet machine | task |
| 12-07-04-audio | tools: the commit hook competes for the machine | not |
| 12-07-05-audio | notes and the task: a documented way to run the eval; commit in smaller steps | mixed |
| 12-07-06-release | notes: the hook runs the whole check, skip the extra run | not |
| 12-07-07-audio | docs: a per-component list for later runs | not |
| 12-07-08-engagement | tools: the hook runs only the changed area's tests | not |
| 12-08-02-audio | the task: the hook already runs the check | task |
| 12-08-03-frontend | the task: the failure messages of a failing run | task |
| 12-08-04-frontend | the task: removing hit words changes existing tests | task |
| 12-08-06-frontend | the task: the colour constraints as a check script | task |

- [D] First 8: 5 task, 1 mixed, 2 not. Mark: at most 1. **Not met**: the count would have to
  fall by 4 to reach the mark. All 14: 9 task, 1 mixed, 4 not.
- [I] The type of answer has changed from the 4 in the proposal (key files, a tolerance, an
  ordering, a missing test target) to facts about the place the run works in (path rules of the
  worktree guard, what the hook runs, load on a shared machine) and to the size of a step. The
  task paragraph covers what a run must find or guess about its step; it does not cover the
  working place. [I] These could go in the charter or in the manager's notes; that is a
  question for a later proposal, not decided here.
- [U] The reviewer's one-change answer is asked for every review and always names something; a
  run with nothing to change cannot say so. The data cannot say how often the answer would have
  been "nothing".

**(b) Stopped runs with uncommitted work.** [O] The one stop: the audio run of f2e75a80. Its
first checked piece was committed before the limit; the follow-up message that resumed it names
uncommitted edits in two files of the next piece. [D] 1 of 1 stopped runs; the mark was 0. The
loss is small (work not yet checked, which the task told the run to commit only when checked)
but the mark is as written. [O] The same run had also been stopped once by the founder; the
manager's check found its unfinished work intact.

**Also watched.** [O] Context added before the first change, the reviewed frontend runs after
the cut-off: 12-04-02 167,754; 12-07-03 121,323; 12-08-03 66,406; 12-08-04 39,728; 12-08-06
168,462 tokens. Before: 127k, 134k, 138k in 3 of 4. [D] Two of 5 now are higher than any of the 3,
and two are far lower; no pattern for 5 runs.

## 4. P-008: runs side by side

**(a) Runs started beside a run whose result they need.** [O] Digests and tasks of the five:
no review and no manager message names one. [O] The nearest: in 4c2b2c3a two halves of one step
started together on ids fixed in both tasks; the half that needed the other's merged result (a
test that the ids exist) was left out of its task and sent to it as a follow-up after the first
half merged. [O] In 2536ec87 a frontend run and an audio run were started at the same time with
the frontend one built on a contract the audio one had already written down. [D] 0 of 32; the
rule is followed. [I] The task paragraph in P-007 ("starts after that work is merged") and the
charter's text probably cause this; not tested.

**(b) Stop followed by a message.** [O] One stop (f2e75a80, 2026-12-02). Before it, the manager's
message to the founder said the 5-hour window was at 85 percent when the run started and that
it resets at 12:20, and that each checked piece is committed. The manager session was itself cut
by the same limit; after the reset it checked the run's branch, told the founder that the run
had stopped at the limit after its first checkpoint, that it was picking up its unfinished edits,
and that a new window ends at 19:00. [D] The three facts (which run, what it left, the reset
time) all came, in two messages and not one. The uncommitted files were named to the run, not to
the founder. **Partly met.**

**Recorded, no mark.** [O] Runs at once at most (from each run's first to last message, so an
upper bound where a run waited): f2e75a80 4, 4c2b2c3a 3, b7596d2b 2, 2536ec87 4, bcf613d3 1.
Sessions with a stop: 1 of 5 (before: 2 of 3). Runs cut per stop: 1 (before: 2). Founder's rating
of the session with a stop: 4 (12-02-01); of the four without: 5, 5, 4, 5 (12-03-01, 12-04-01,
12-08-01, 12-08-05). [O] Outside the five: 3de6c3fd (2026-11-29 and 11-30, after the cut-off)
had 2 stops, one of them on a run; that session is not reviewed.

## 5. P-009: the model of each run

**(a) A model and a reason.** [O] All 32 Agent calls of the five sessions carry the `model`
setting, and every task has a line that names the model and gives a reason: the effort level and
a "because" clause, or in one case (bcf613d3) the founder's word. [O] The model in each run's own
transcript equals the model asked, 32 of 32. [O] In all 11 sessions after the cut-off, 59 of 59
runs carried a model. [D] Met (0 of 13 before; 0fda4739's run, before the cut-off, had none).

**(b) The mix.** [O] Sonnet 16, Opus 13, Fable 2, Haiku 1. By session: f2e75a80 Opus 4, Sonnet
5, Haiku 1; 4c2b2c3a Opus 4, Sonnet 5, Fable 1; b7596d2b Opus 1, Sonnet 1; 2536ec87 Opus 4,
Sonnet 5; bcf613d3 Fable 1. [D] Half the runs are no longer on Opus.

**(c) Usage-limit stops.** [O] 1 of 5 sessions. [D] Fewer than 2 of 3. [I] Not attributable: the
plan change of 2026-12-03 and P-008 both bear on it, and the only stop is the only session before
the plan change. Counting the 11 sessions in the data: before the plan change 2 of 5 sessions had
a stop (3de6c3fd, f2e75a80); after it 0 of 6.

**Guard.** [O] Asked and done and verified both at least 4:
- the first 8 reviewed runs: 12-03-04, 12-04-02, 12-07-04, 12-07-05, 12-07-06 pass; 12-03-02
  (A 3), 12-03-03 (A 3), 12-07-03 (V 3) do not. [D] 5 of 8, against 7. **Not met.**
- by model, over the 14: Sonnet 4 of 5 (12-08-03 fails: A 3, V 3), Opus 4 of 7 (12-03-03,
  12-07-03, 12-07-07 fail), Fable 1 of 2 (12-03-02 fails). [D] Total 9 of 14.
- [I] The misses are not tied to the model: 2 of 3 in the first 8 were Opus, 1 Fable; the one
  Sonnet run among the first 8 passed. The guard was written to catch quality lost to a cheaper
  model; it did not catch that, and it still fails.
- [O] 12-08-03 is the case to read: a test-flake step that ran 127 active minutes on Sonnet with
  the cause unconfirmed (A 3, V 3, W 2); the manager sized it at about 80 thousand tokens and a
  short run; at three hours the founder asked whether that was within expectations (2536ec87).
  [U] Whether Opus would have found the cause faster; the flake never reproduced.
- [O] Defects after a reported pass: see P-011, 1 of 5 sessions (1 of 3 before). [D] Not worse.

## 6. P-010: the manager checks before passing on

**(a)** [O] Verified in the five manager reviews: 12-02-01 4, 12-03-01 4, 12-04-01 4, 12-08-01 4,
12-08-05 4. [D] Met, 5 of 5 (4, 3 and 4 before).

**(b)** [O] Delegation evidence naming work passed on without the manager's own check:
- 12-03-01: a merge pushed before its check result was read; some audio claims only partly
  rechecked. 1.
- 12-08-01: "mostly checked on main". Soft.
- 12-08-05: one claim passed on, labelled unchecked in the message. The rule asks for exactly
  this, so it is not a failure.
- 12-02-01 and 12-04-01: none in the delegation line; 12-02-01's verified line names partial
  rechecks of one run's claims; 12-04-01 says it did not rerun the runs' own tests, and says so
  to the founder.
[D] Narrow reading 1, the mark is at most 1: **met**. A wide reading counts 4. Before: 3 of 3.

**(c)** [O] Messages in the manager transcripts with the labelled three-part form (checked by
me, the agent says, nobody checked): f2e75a80 4, 4c2b2c3a 7, b7596d2b 2, 2536ec87 6, bcf613d3 1.
[O] The digests show short merge notes without it in f2e75a80, 4c2b2c3a and
2536ec87 (the digests cut long messages, so only the short ones are certain). [D] Every session has the form; not every message that reports a run
does. **Partly met.** [I] Whether a short merge note needs the three parts is a question for the
text, which says "when a run reports, the manager checks before telling the founder".

## 7. P-011: the app path

**(a) Defects the founder finds after a reported pass.** [O] The founder's prompts in the five
digests (f2e75a80 13, 4c2b2c3a 12, b7596d2b 3, 2536ec87 15, bcf613d3 4): one prompt reports
something wrong with earlier work, F2 of bcf613d3: one part of the app works
poorly for him and a stronger signal he asked for a session before is not there. The
reviewer's answer for 12-08-05 says the ask was half delivered a session earlier. [U] Whether the
earlier session reported that part as passing. [O] In 4c2b2c3a the founder did not see a
feature the manager had told him about; the manager found the build older than the work and
rebuilt (12-03-01 names it as the session's biggest loss). [I] Not a defect after a reported
pass: a stale build. [O] The checks of 8 of 8 first runs name Founder steps and the manager's
messages say what nobody checked, so a crash of the 11-22 kind did not reach the founder.
[D] 1 of 5 sessions (1 of 3 before): **not met** against the mark of 0, with a base too small to
say it is worse. [U] The prompts of the six unreviewed sessions were not read.

**(b) Reports of the first 8 reviewed runs.** [O] Read in the hand-back text of each run
transcript (the digests cut the reports at 3,000 characters): each of the 8 either says how the
change was driven through the app's own test target or lists steps left for the founder, 8 of 8
(7 list founder steps; the release run, 12-07-06, says its tests ran in the app's own test target and that nothing needs the founder's device). [O] No review of the 14 says the app was never run without either; a grep of the
29 new records finds the wording only in 12-02-02-outfitter and 11-29-02-frontend, neither in the
set. [D] Met, 8 of 8 and 0. [I] The reports name a Founder step easily, which makes (b)
a weak test of "driven through the app path". [U] Whether the stand-in for a device permission
now exists in RingoStar's roadmap.

## 8. P-012: new files have an owner

**(a)** [O] Scope evidence of the first 8 reviewed runs, and the other 6: none names a path the
roster does not list. Three evidence lines say the run added a row (12-07-04, 12-07-05,
12-07-08). [D] 0 of 8, **met** (3 of 8 before). [I] HR's review of 2026-11-29 gave the roster
patterns and owners for the 22 files that had none, so a drop in the reviews is not due to the
rule alone.

**(b)** [O] Method, repeated read-only: the shared core library is the top folder of RingoStar's
core sources (no sub-folders); for each file, the base name is matched against the names and
patterns in backticks in the roster's rows (shell-style, the single `*` ignored); the creating
commit is the one that added the file. The earlier study matched base names to the rows by hand,
so the two are close, not equal.
- [O] 66 files now; 39 at the cut-off; 27 created after it and still there. All 39 are covered by
the roster at the cut-off and by today's roster (on 2026-11-29, 20 of 37 were not).
- [O] The 27 by creator: frontend 11, audio 10, engagement 4, content 1, storyteller 1.
- [O] Covered today: 26 of 27. The one not covered: an engagement file of 2026-12-03, whose row
says rule files "it adds to this row" but whose name is not in it.
- [O] Covered by the roster as it was at the cut-off: 20 of 27. For the other 7: 4 had a row
change in the same commit that created them, 2 had been covered by an earlier roster edit, 1
never was.
- [D] 1 of 27 not covered; the mark was 0. **Not met**, by one file. [I] The rule worked
for 6 of 7 files that needed it. [U] Whether a pattern covers a file for the right owner, which
a name match cannot say.

## 9. What this does not settle

- [U] Whether the rules caused the changes. There is no run of the same steps without them; the
  plan changed on 2026-12-03; the manager's own toolkit changed on 2026-12-01 and may be the cause of some of what is seen in P-009 and P-008.
- [U] Sessions the founder did not review (6 of the 11 that started runs; 27 of the 59 runs
  started after the cut-off are in them) cannot be measured on the review marks, and only 14 of
  the 59 runs have a review.
- [I] The marks were written from 3 to 5 sessions' worth of data and the measure now has 1 to 5
  sessions; a miss by one (P-012 b, P-010 b) is within what one more session changes.
- [I] Next steps are the founder's: whether the P-007 answers (the working place) are a new
  proposal; whether the P-009 guard should be rewritten, since a guard that fails for
  reasons unrelated to the model tells little; and whether the site's plain lines for P-006 to P-012,
  which say "Not measured yet", should be updated.
