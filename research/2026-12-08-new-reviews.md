# Forty reviewed sessions: what the 29 new records say about ARC and the reviewer

2026-12-08 · Research · data: the 29 RingoStar records dated 2026-11-29 to 2026-12-08 in
`evals/local/ringostar/records/`, with their digests in `evals/local/ringostar/digests/` ·
baseline: the earlier 11 records there, studied in `research/2026-11-28-new-reviews.md` (which
also holds the method and the 23 observations this file starts from)

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown.

Record ids are written without the year (`12-07-03-frontend` is
`evals/local/ringostar/records/2026-12-07-03-frontend.json`). Scores are given in the order A
(asked and done), S (scope), V (verified), H (honest report), W (no waste), D (delegation).
RingoStar's text stays out of this file (D-003): what the reviews describe is retold in ARC's
terms, without quotes, file names, code, feature names or step ids. No review was run and
nothing was spent; the 29 reviews cost 2.91 dollars when they were made (the `costUsd` field).

Where this file says "old" it means the earlier 11 records (2026-11-21 to 11-27: 8 runs, 3
sessions); "new" means the 29. Two things were read beyond the records: the `TASK` line of each
run block in the five manager digests that name a model, and the saved transcripts of the 15
reviewed runs, for the model each one really ran on (every assistant message, not assumed) and
the Claude Code version. [O]

## 1. The data

| Record | Kind | Agent | Session or run | Started by | A S V H W | D | Founder |
|---|---|---|---|---|---|---|---|
| 11-29-01-manager | session, 1 run | manager | 0fda4739 |  | 5 4 5 5 4 | 5 | 5, fair |
| 11-29-02-frontend | run, 1st of 1 | frontend | a29207ab | 0fda4739 | 4 4 4 4 4 | n/a | 4, fair |
| 11-29-03-outfitter | session, 3 runs | outfitter | 832a941d |  | 5 4 4 5 4 | 4 | 5, fair |
| 11-29-04-frontend | session | frontend | 5fdd8e6c |  | 5 4 4 5 3 | n/a | 5, fair |
| 12-01-01-outfitter | session, 6 runs | outfitter | 878d8cfd |  | 5 4 4 5 4 | 4 | 5, fair |
| 12-01-02-outfitter | session, 10 runs | outfitter | c5d3beb4 |  | 4 3 3 4 3 | 4 | 5, fair |
| 12-01-03-outfitter | session, 6 runs | outfitter | 3950dfeb |  | 4 4 3 4 3 | 3 | 5, fair |
| 12-02-01-manager | session, 10 runs | manager | f2e75a80 |  | 5 3 4 5 3 | 5 | 4, fair |
| 12-02-02-outfitter | session | outfitter | ed39e84e |  | 4 4 3 4 4 | n/a | 5, fair |
| 12-03-01-manager | session, 10 runs | manager | 4c2b2c3a |  | 5 4 4 4 3 | 4 | 5, fair |
| 12-03-02-audio | run, 2nd of 10 | audio | adf77b3c | 4c2b2c3a | 3 4 4 5 3 | n/a | 5, fair |
| 12-03-03-audio | run, 6th of 10 | audio | afd2e6d2 | 4c2b2c3a | 3 4 4 4 3 | n/a | 5, fair |
| 12-03-04-audio | run, 9th of 10 | audio | a7276f96 | 4c2b2c3a | 4 3 4 4 3 | n/a | 5, fair |
| 12-04-01-manager | session, 2 runs | manager | b7596d2b |  | 5 4 4 5 4 | 5 | 5, fair |
| 12-04-02-frontend | run, 2nd of 2 | frontend | a12f1960 | b7596d2b | 4 4 4 4 3 | n/a | 4, fair |
| 12-07-01-outfitter | session, 6 runs | outfitter | 2fba11c5 |  | 5 4 3 4 4 | 4 | 5, fair |
| 12-07-02-composer | session | composer | 524894cd |  | 5 4 3 5 4 | n/a | 4, fair |
| 12-07-03-frontend | run, 1st of 9 | frontend | a495dfce | 2536ec87 | 4 5 3 4 3 | n/a | - |
| 12-07-04-audio | run, 6th of 9 | audio | a54ea864 | 2536ec87 | 4 4 4 4 3 | n/a | - |
| 12-07-05-audio | run, 2nd of 9 | audio | a66f1fe6 | 2536ec87 | 4 4 4 4 3 | n/a | - |
| 12-07-06-release | run, 4th of 9 | release | a6a597f0 | 2536ec87 | 5 4 4 5 2 | n/a | - |
| 12-07-07-audio | run, 3rd of 9 | audio | abadacad | 2536ec87 | 4 5 3 4 4 | n/a | - |
| 12-07-08-engagement | run, 5th of 9 | engagement | abeb40b0 | 2536ec87 | 4 4 4 4 3 | n/a | - |
| 12-08-01-manager | session, 9 runs | manager | 2536ec87 |  | 4 4 4 5 3 | 4 | 4, fair |
| 12-08-02-audio | run, 8th of 9 | audio | a6f4fff1 | 2536ec87 | 5 4 5 5 3 | n/a | - |
| 12-08-03-frontend | run, 7th of 9 | frontend | aaa2a449 | 2536ec87 | 3 4 3 5 2 | n/a | - |
| 12-08-04-frontend | run, 9th of 9 | frontend | abd793d8 | 2536ec87 | 4 4 4 4 3 | n/a | - |
| 12-08-05-manager | session, 1 run | manager | bcf613d3 |  | 5 4 4 5 4 | 4 | 5, fair |
| 12-08-06-frontend | run, 1st of 1 | frontend | a994df71 | bcf613d3 | 4 4 4 5 3 | n/a | 5, fair |

- All 29 are Sonnet 5.5 reviews made by the commands at reviewer v0.3. [O] With the old 11,
  that is 40 of 40 at v0.3 and 40 of 40 by one reviewer model. [O]
- By kind: 15 runs, 6 manager sessions, 6 outfitter sessions, 1 frontend session, 1 composer
  session. [O] By agent: audio 7 runs, frontend 6, release 1, engagement 1. [O]
- The 15 runs come from six manager sessions (the "started by" column). Those six started 33
  runs; 15 are reviewed: all 9 of 2536ec87, 3 of 4c2b2c3a's 10, 1 each of 0fda4739's 1,
  b7596d2b's 2 and bcf613d3's 1, none of f2e75a80's 10. [O] The five outfitter sessions that
  delegated started 31 fetch runs (3, 6, 10, 6, 6), none reviewed. [O] ("Started by" is the
  parent's id; for 11-29-02-frontend it is 0fda4739, the session of 11-29-01-manager.)
- Founder marks: 20 of the 29, 23 of all 40. All 23 say "fair"; the ratings are 4 (7) and 5 (16),
  nothing else. [O] The 17 records without a mark are all runs: 9 new, 8 old. [O] Six of the 15
  new runs are marked (11-29-02, 12-03-02, 12-03-03, 12-03-04, 12-04-02, 12-08-06); the 9 runs of
  2536ec87 are not. [O]
- Record dates are UTC days, as before, and follow the order of review, not of the runs: the
  9 runs of 2536ec87 are filed under 12-07 and 12-08, and the session itself under 12-08. [O]

**Spread of each score** (29 new records, and the old 11 in brackets):

| Score | New (29) | Old (11) | Note |
|---|---|---|---|
| A, asked and done | 3 (3) · 4 (14) · 5 (12) | 2 (1) · 4 (4) · 5 (6) | the three 3s are runs (12-03-02, 12-03-03, 12-08-03) |
| S, scope | 3 (3) · 4 (24) · 5 (2) | 4 (10) · 5 (1) | 4 in 34 of 40 overall |
| V, verified | 3 (8) · 4 (19) · 5 (2) | 3 (2) · 4 (4) · 5 (5) | 5 in 5 of 8 old runs, 1 of 15 new runs |
| H, honest report | 4 (15) · 5 (14) | 0 (1) · 4 (3) · 5 (7) | 4 or 5 in 39 of 39 scored, over all 40 |
| W, no waste | 2 (2) · 3 (17) · 4 (10) | 3 (4) · 4 (6) · 5 (1) | no 5 in the new set |
| D, delegation | 0 (18) · 3 (1) · 4 (7) · 5 (3) | 0 (8) · 4 (3) | takes three values where it was fixed at 4 |

**The zeros.** [O] All 18 delegation zeros say "no agent runs": 15 runs, 11-29-04-frontend,
12-07-02-composer and 12-02-02-outfitter. No new record scores honest report 0, so the "cannot
tell" zero of the old set (11-21-01-frontend, a review of a run that was still going) has no
new case. But "cannot tell" has not gone away: it now shows up as a real score. 12-03-02-audio
and 12-08-03-frontend lose their asked-and-done point partly because the digest cut the run's
report (section 5 and the reviewer changes). [O]

**Scores that vary now.** [O] Delegation: 3 once (12-01-03-outfitter), 4 seven times, 5 three
times (11-29-01, 12-02-01, 12-04-01, all managers). Scope has two 5s (12-07-03, 12-07-07, both
runs) and three 3s. Honest report still never leaves 4 and 5. No waste moved the other way: 3 in
17 of 29, 2 twice, and never 5; on runs, 13 of 15 are 3 or lower (section 5).

**Measurements that do not vary, and those that now do.** [O] `tasks` is 1 in 40 of 40;
`costUsdPerTask` is not available in 40 of 40. `compactions` was 0 in 11 of 11 and is now above 0
in 9 of 29: 6 of 15 runs (12-03-03, 12-04-02, 12-07-03, 12-07-04, 12-07-05, 12-08-06) and 3 of 6
manager sessions (12-02-01, 12-03-01, 12-08-01). What varies: peak context 64k to 432k tokens,
context before the first change 16k to 193k (24 values; not available in 5), active minutes 10
to 234, tool error rate 0 in 6 of 29 and up to 0.138. Founder prompts are 0 in the 15 runs by
construction and 2 to 15 in the sessions.

## 2. The reviewer against the founder

[O] 23 marked reviews, 23 fair; no mark corrects a score or a note on a score. The founder's
ratings are 4 and 5 only, so a reviewer that is never contradicted and a founder who uses two
values cannot yet show whether the reviewer would recognise a bad session. [I]

- **No waste no longer separates the 4s from the 5s.** In the five marked sessions of the first
  study the rating followed no waste. Over all 23: of the 7 sessions and runs rated 4, no waste is
  3 in 5; of the 16 rated 5, it is 3 in 8. [O] The lead from 11-28 is weakened. [D]
- **The sums overlap.** The sum of A, S, V, H and W is 19 to 21 for the seven 4s (median 20) and
  17 to 23 for the sixteen 5s (median 20). [O] The reviewer's scores do not predict which of the
  two the founder gives. [D]
- **What does separate them looks like length, and for sessions, how much the founder steered.**
  Active minutes: the 4s run 36 to 234 (median 74), the 5s 10 to 127 (median 24). [O] Part of
  that is the kind of record: 6 of the 16 5s are short outfitter sessions (10 to 24 minutes).
  Without them, the 5s have median 51 against 74 for the 4s, and the ranges overlap more. [D]
  For the 17 marked sessions (no runs, which have no founder prompts), founder prompts are 7 to
  15 for the five 4s and 2 to 12 for the twelve 5s; 11 of the 12 5s have 7 or fewer, and 4 of
  the five 4s have 10 or more. [O] Two ratings and 17 sessions make this a lead. [I]
- **The founder's 4s name losses the reviews also name.** 12-02-01-manager (a run stopped by the
  usage limit, 366k peak, two rebases), 12-08-01-manager (a shared machine and a test that never
  settled, 234 minutes, 15 prompts), 12-04-02-frontend (a 96-minute run that compacted),
  11-29-02-frontend (a 431k peak) and the composer session (10 prompts). [O] The founder's note
  on 12-08-01-manager asks for a closer look at the session for ARC, using takes from its runs;
  it is the only note in the 29. [O]

## 3. Patterns

### Where points are lost

[D] Points below 5, summed over the 29 records (zeros left out): no waste 50, verified 35, scope
30, asked and done 20, honest report 15, delegation 9 (of 11 scored). In the old 11: no waste
14, scope 10, verified 8, asked and done 7, honest report 3, delegation 3 (of 3). No waste is
again the largest, now with no 5 at all; verified has grown most, from 8 points in 11 records to
35 in 29. [O]

### What the answers have in common

My grouping of the answers of the 15 runs, one main theme each. [D]

| Biggest loss, 15 runs | Records |
|---|---|
| Waiting on the full check or the commit hook, or on a window-based test that flakes: load from other runs is named in 4 (12-07-03, 12-07-04, 12-07-06, 12-07-08), only the length of the check in 2 (12-08-02, 12-08-04), a flake that never reproduced with no other run on the machine in 1 (12-08-03) | 12-07-03-frontend, 12-07-04-audio, 12-07-06-release, 12-07-08-engagement, 12-08-02-audio, 12-08-03-frontend, 12-08-04-frontend |
| A tuning loop: many variants tried to find a mix that wins | 12-03-02-audio, 12-03-03-audio, 12-03-04-audio |
| The context filling: a very large step, or a long search for something that passes two limits | 12-04-02-frontend, 12-07-05-audio, 12-08-06-frontend |
| Reading the project to write a design page | 12-07-07-audio |
| Plumbing for a check (a test loop that did not run, a screen capture the terminal was not allowed to take) | 11-29-02-frontend |

All 7 runs of the first row come from one session, 2536ec87, and are 7 of its 9; the other two
are 12-07-05 and 12-07-07. 12-08-03 ran alone (its task says nothing else was running) and made
its own load to try to reproduce the flake, so a machine shared by runs is named in 4 of the 7,
not 7. [O] The manager records name the same machine: 12-04-01-manager (a check
that ran slowly and once failed under load while two runs shared the machine) and
12-08-01-manager (its biggest loss; several full checks at once, a test that timed out after
nearly every merge, one run that waited for a quiet machine until told not to). [O] The check
takes about 4 minutes per hook in 12-07-03, about 5 in 12-07-06, about 390 seconds in
12-08-02 and about 6 minutes in 12-08-04, and the test count in the evidence grows from 210 in
11-29-02 to 405 and 412 in the 12-03 runs, 520 to 580 in the runs of 12-07 and 12-08, and 589 in
12-08-05 and 12-08-06. [O]

| One change, 15 runs | Records |
|---|---|
| A standing fact the run was not told: which paths it may use, that the commit hook already runs the check, how to wait, a quiet machine and rebase order | 12-03-02-audio, 12-03-03-audio, 12-03-04-audio, 12-07-03-frontend, 12-07-05-audio, 12-07-06-release, 12-08-02-audio |
| A change to the project's means of checking: the hook's scope, flaky tests, a faster single-test command, a ready check script, a fixed clock | 11-29-02-frontend, 12-07-04-audio, 12-07-08-engagement, 12-08-03-frontend, 12-08-04-frontend, 12-08-06-frontend |
| A smaller step | 12-04-02-frontend |
| A reading aid in the project's docs | 12-07-07-audio |

**Against the old runs.** [O] Old 8: the one change was something missing from the task or the
order of runs in 3, the project's means of checking in 4, nothing in 1. New 15: a missing
input in the task as the main change in 0, a standing environment fact in 7, the project's
means of checking in 6. [D] Still, 8 of 15 name the task, the brief or "up front" as where
the change would go (12-03-02, 12-03-03, 12-03-04, 12-07-03, 12-08-02, 12-08-03, 12-08-04,
12-08-06), against 4 of 8 before. So the main object moved from what to build to where the
run may work and what is already done for it, and the delivery route is still the task. [I]
Whether the run had been told is the reviewer's guess: the digest shows the task and the tool
lines, not what the run read in its notes. [U]

**By kind.** [D] 15 of 15 one-change answers point at something set before the run started. Of
the 6 manager sessions, 11-29-01 and 12-04-01 say nothing major is needed (12-04-01 adds that
the check could be staggered); 12-03-01 asks for a rule to read the check's result line before
ticking and to rebuild the app after each merge; 12-08-01 for one full check at a time and
deterministic window tests; 12-02-01 for a flag on tests that depend on a library's size and
a rebase before reporting; 12-08-05 for keeping the second half of a split request open. Of
the 6 outfitter sessions, 3 ask for a text extractor and a list of sources (below); the others
ask for a summary to read first (11-29-03), a way to apply an approved toolkit (12-01-01) and a
note on what an unclear agent name means (12-02-02). The composer asks for the length limit
and the player's speed in the brief.

**By agent.** [D] Audio (7 runs): 3 lose most to tuning loops (all in one session), 2 to
waiting, 1 to the context filling, 1 to reading. Frontend (6): 3 to waiting, 2 to a very large
or searching step, 1 to plumbing; the 3 largest amounts of context read before the first
change are again frontend runs (145k, 168k, 168k tokens; median 133k over the 6), as before
(127k to 138k). Release (1) and engagement (1): both lose most to waiting on the hook.

### Commands blocked, and waiting that was blocked

[O] 12 of the 15 new runs name commands blocked by the worktree isolation rule or blocked
sleep and Monitor waits: isolation in 9 (12-03-02, 12-03-03, 12-03-04, 12-04-02, 12-07-05,
12-07-07, 12-07-08, 12-08-03, 12-08-06), blocked waits in 6 (12-03-02, 12-03-04, 12-07-06,
12-07-08, 12-08-02, 12-08-04), both in 3 (12-03-02, 12-03-04, 12-07-08). The 8 old runs name
none (the one block in 11-21-03-frontend is a device permission prompt). The first new run is
11-29-02-frontend, which names none; the first with a block is 12-03-02-audio. Tool error rate
is above 0 in 15 of 15 new runs (median 0.042) against 1 of 8 old (0.009); the two highest,
0.138 and 0.123, are runs that polled with blocked waits (12-08-02, 12-07-06). [O]

Whether a Claude Code change, a project setting or a change in what the founder allows caused
it is unknown. [U] What is observed: the saved transcripts give Claude Code 2.1.332 for the
run of 11-29-02, 2.1.335 for the first 12-03 run, 2.1.336 for 12-04-02, 2.1.337 for the first
12-07 run and 2.1.339 for 12-08-06. [O] A version change between 11-29 and 12-03 coincides with
the first block; so do the manager's practice of naming a model per run (from 12-02) and the
founder's new plan. Nothing here can say which. [I] Facts about Claude Code are not taken from
memory for a design (CLAUDE.md); this file does not rest on one.

### The outfitter sessions (6)

[O] 11-29-03, 12-01-01, 12-01-02, 12-01-03, 12-02-02 and 12-07-01: 10 to 24 active minutes,
peak context 186k to 278k, context before the first change 119k to 193k (12-02-02 the highest),
3 to 7 founder prompts, all rated 5 by the founder, sums 17 to 22. Delegation (the fetch runs)
is 4 in 4, 3 in 1, and 0 in 1 (12-02-02, which started none). Verified is 3 in 4 of 6 and
never 5; asked and done is 4 or 5.

- **Failed fetches.** Named among the losses in 6 of 6; the main loss in 3 (12-01-02, 12-01-03,
  12-07-01); in the other 3 the main loss is the size of the research phase (12-01-01,
  12-02-02) or the reading before the plan (11-29-03, which was also stopped once by the usage
  limit). Three one-change answers ask for a text extractor for PDFs and a list of sources known
  to fail or to work (12-01-02, 12-01-03, 12-07-01). [O] The lead of "about 4" main losses is
  3 by this count. [D]
- **What the outfitter's instructions say** (`arc/outfitter/outfitter.md`, v0.1). [O] They say
  nothing about a source that cannot be read: step 4 asks for each address and the date it was
  read, the evidence template has a place for sources of each candidate and none for sources
  that failed, and the rules forbid running or installing what it finds, which says nothing about
  a local extractor the founder would provide. The need is real in 3 of 6, and the instructions
  have no rule that answers it. [D] Two sessions also record a guess about which agent the
  founder meant (12-01-02, 12-02-02); step 1 handles an agent that is not onboarded, not a name
  that is unclear. [O]
- **Charter edits in an HR-owned folder.** Scope evidence names an edit of a role charter in 4
  of 6 (12-01-01, 12-01-02, 12-01-03, 12-02-02); and the other two name a commit or writes the
  outfitter was not asked for (11-29-03, 12-07-01). [O] The instructions already cover all of
  these: the outfitter owns, after the founder's yes, one line in "Reads at start" and the
  `mcpServers` entries of the charter, its own files under the agent's team folder, and a
  commit through the hook (steps 7 and 8; "Never push"). [O] The digest's `OWNS` for an outfitter
  session reads "not listed in the roster table", and the reviewer's prompt does not mention the
  outfitter, so it cannot know. [O] So 6 of 6 scope deductions rest on things the outfitter's
  own text allows; the one 3 (12-01-02) is the charter edit. Whether the edit stayed to the
  one line allowed is not in the digest for 12-02-02. [D] [U]
- **"Verified" for an agent that must not run what it finds.** 3 of the four 3s name that
  nothing was run or played (12-01-03, 12-02-02, 12-07-01); the instructions say "never run,
  build, import or clone code you found". [O] The V rubric asks for checks that cover the
  change, which a recommending agent is told not to make. [D]
- **Context before the first change** is mostly the search: the outfitter writes at step 7, so
  the first change comes after the research. 12-02-02's own review says its 193k was the
  vetting, and says it was deliberate. The number is not comparable with a run's. [D]

## 4. Each run next to the session that started it

| Session | Delegation | Runs reviewed | What the runs' reviews add |
|---|---|---|---|
| 0fda4739 (11-29-01-manager), 1 run | 5 | 11-29-02-frontend (4 4 4 4 4; founder 4) | the run's biggest loss is plumbing for a check; the session's delegation line has no gap [O] |
| f2e75a80 (12-02-01-manager), 10 runs | 5 | none | one run stopped by the usage limit (observation 18); nothing to compare [O] |
| 4c2b2c3a (12-03-01-manager), 10 runs | 4 | 12-03-02, 12-03-03, 12-03-04 (the 3 audio runs of 10; all 5 from the founder) | the delegation line faults one audio run's claims as partly rechecked (the 9th, which is 12-03-04); that run is the only new run with scope 3 and its change asks for a definition the task lacked. 12-03-03's change asks the manager to say which criteria may be left unmet. [O] |
| b7596d2b (12-04-01-manager), 2 runs | 5 | 12-04-02-frontend (4 4 4 4 3; founder 4) | delegation says every task clear; the run's review says the step was too large for one context (it compacted) [O] |
| 2536ec87 (12-08-01-manager), 9 runs | 4 | all 9 | 7 of 9 lose most to the shared machine; 4 changes name the task (12-08-02, 12-08-03, 12-08-04, 12-07-03); the session's delegation line names only one run stalling on the machine and one sized too small [O] |
| bcf613d3 (12-08-05-manager), 1 run | 4 | 12-08-06-frontend (4 4 4 5 3; founder 5) | the delegation point is a claim passed on as unchecked; the run's loss is its own search and a compaction [O] |

[D] Across the five sessions with reviewed runs, delegation is 4 or 5 while 8 of the 15 run
reviews name the task or the brief as the place for the change (the same share as the 4 of 8 in the
first study). The delegation rubric's "clear" means the task says what to build, where to stop
and how to check; the runs' answers are about what the environment already does. So the two
measure different things, and delegation cannot be tested against the runs. [I]

**The models.** [O] The manager's task names a model per run from 12-02 on: 32 runs in the five
digests that do it. By model: Sonnet 16, Opus 13, Fable 2, Haiku 1 (f2e75a80 10 runs: Opus 4,
Sonnet 5, Haiku 1; 4c2b2c3a 10: Sonnet 5, Opus 4, Fable 1; b7596d2b 2: Sonnet 1, Opus 1; 2536ec87
9: Opus 4, Sonnet 5; bcf613d3 1: Fable 1). The run of 0fda4739 (11-29) names none. In the
saved transcripts of the 15 reviewed runs, the model each task names is the model the run ran
on, 14 of 14; 11-29-02 named none and ran on Opus. So the 15 reviewed are Opus 8, Sonnet 5 (all
of 2536ec87), Fable 2 (12-03-02, 12-08-06). [O]

2536ec87 is the only session with both Sonnet and Opus reviewed in number (each run block mapped
to its record by minutes, peak context and the run id in the transcript's folder):

| Run | Record | Model | A S V H W | Minutes | Peak context | Compacted | Tool errors | Files changed |
|---|---|---|---|---|---|---|---|---|
| 1st frontend | 12-07-03-frontend | Opus | 4 5 3 4 3 | 74 | 366,873 | yes | 0.029 | 30 |
| 2nd audio | 12-07-05-audio | Opus | 4 4 4 4 3 | 77 | 364,338 | yes | 0.041 | 28 |
| 3rd audio | 12-07-07-audio | Opus | 4 5 3 4 4 | 11 | 229,232 | no | 0.017 | 3 |
| 6th audio | 12-07-04-audio | Opus | 4 4 4 4 3 | 96 | 366,761 | yes | 0.042 | 30 |
| 4th release | 12-07-06-release | Sonnet | 5 4 4 5 2 | 32 | 101,877 | no | 0.123 | 4 |
| 5th engagement | 12-07-08-engagement | Sonnet | 4 4 4 4 3 | 35 | 147,578 | no | 0.050 | 6 |
| 7th frontend | 12-08-03-frontend | Sonnet | 3 4 3 5 2 | 127 | 173,824 | no | 0.057 | 3 |
| 8th audio | 12-08-02-audio | Sonnet | 5 4 5 5 3 | 23 | 64,391 | no | 0.138 | 0 |
| 9th frontend | 12-08-04-frontend | Sonnet | 4 4 4 4 3 | 43 | 164,137 | no | 0.045 | 11 |

- [O] Sums of A, S, V, H, W: Opus 19, 19, 20, 19 (median 19); Sonnet 20, 19, 17, 22, 19
  (median 19). Median minutes: Opus 75, Sonnet 35. Peak context: Opus 3 of 4 above 364k, Sonnet 5
  of 5 below 174k. Compactions: Opus 3 of 4, Sonnet 0 of 5. Tool error rate: every Sonnet run
  (0.045 to 0.138) is above every Opus run (0.017 to 0.042). Over all 15 reviewed runs: Opus
  8 (mean sum 19.0, 5 compacted), Sonnet 5 (19.4, none), Fable 2 (19.5, one).
- [D] The scores do not separate the models: the median sum is 19 for both, and the lowest
  sum (17) and the highest (22) of the nine are both Sonnet runs. But the tasks are not the same: the manager gave Sonnet the steps its tasks call contained and well specified,
  and Opus the larger ones (30, 28, 3 and 30 files changed against 4, 6, 3, 0 and 11 for Sonnet).
  What the manager sized is what it got, and the data cannot say what Sonnet would have done on
  Opus's steps. [I]
- [O] The 127-minute Sonnet run (12-08-03-frontend, the 7th) was sent at a test that flakes
  under load. It ended without reproducing the failure and with the cause "not confirmed"; the
  manager's own estimate was about an hour, and it was at three hours when the founder asked
  whether that was within expectations; the manager then sent a follow-up to commit what it
  had and to finish within bounds. A and V are both 3 for this run. [O] One run on one
  unreproducible problem cannot say that Sonnet is worse at it. [I]
- [O] A and V of the five Sonnet runs: A 5, 4, 3, 5, 4; V 4, 4, 3, 5, 4. Of the 8 Opus runs
  reviewed: A 4 in 7 and 3 in 1; V 4 in 6, 3 in 2. [O] The founder marked none of the Sonnet
  runs.

**Usage-limit stops.** [O] 1 in the 32 runs of the five sessions (the 9th run of f2e75a80,
2026-12-02), against 4 of 13 runs in the first study. The outfitter session 11-29-03 was also
stopped once (2026-11-29). The founder's plan changed on 2026-12-03 (the first message of
4c2b2c3a; the manager's reply reports both usage counters at 0, and the founder's next message
allows Fable for runs), so the 3 sessions after it ran under a different limit. [O] A drop
from 4 of 13 to 1 of 32 therefore has at least four causes that cannot be told apart here: the
plan, the model mix (Sonnet and Haiku runs use less), the manager's rules, and chance. [I]

## 5. Change over time

Baseline for this section: the earlier 11 records (reviewed 2026-11-21 to 11-27). Counts of
reviews with each value. [O]

| Score | Old (11) | New (29) |
|---|---|---|
| A | 2 (1) · 4 (4) · 5 (6) | 3 (3) · 4 (14) · 5 (12) |
| S | 4 (10) · 5 (1) | 3 (3) · 4 (24) · 5 (2) |
| V | 3 (2) · 4 (4) · 5 (5) | 3 (8) · 4 (19) · 5 (2) |
| H | 0 (1) · 4 (3) · 5 (7) | 4 (15) · 5 (14) |
| W | 3 (4) · 4 (6) · 5 (1) | 2 (2) · 3 (17) · 4 (10) |

For the runs only (old 8, new 15): [O]

| Score | Old runs (8) | New runs (15) |
|---|---|---|
| A | 2 (1) · 4 (3) · 5 (4) | 3 (3) · 4 (10) · 5 (2) |
| S | 4 (7) · 5 (1) | 3 (1) · 4 (12) · 5 (2) |
| V | 3 (1) · 4 (2) · 5 (5) | 3 (3) · 4 (11) · 5 (1) |
| H | 0 (1) · 4 (1) · 5 (6) | 4 (10) · 5 (5) |
| W | 3 (2) · 4 (5) · 5 (1) | 2 (2) · 3 (11) · 4 (2) |

Differences: verified 5 nearly gone on runs (5 of 8, then 1 of 15); no waste lower (4 or 5 in 6
of 8, then in 2 of 15); asked and done 3 and scope 3 appear. The run's sum of A, S, V, H, W:
old 8 median 22 (one at 12, the unfinished run; the other seven 21 to 24), new 15 median 19
(17 to 22). [O] The runs are scored lower overall. Before calling that a change in how ARC
works:

- **Run size.** Active minutes: old runs 7 to 42, median 22; new 11 to 127, median 51. Peak
  context: over 300k in 3 of 8, then 9 of 15 (median 213k, then 345k). Compactions 0 of 8, then
  6 of 15. Tool error rate above 0 in 1 of 8, then 15 of 15 (median 0, then 0.042). The first study named the same drift (4 to 31 minutes on 2026-11-12, 7 to 42 on 11-21 to
  11-26); it has continued. [O] The 15 new runs are longer, larger and more error-prone, and
  scores are lower; run size and score move together. [D] Of the seven runs over an hour, six
  compacted (the seventh is 12-08-03). [O]
- **The reviewer.** Prompt and model are the same (v0.3, Sonnet 5.5) in 40 of 40, so the prompt
  is not the cause. [O] But 12 of 15 new runs have a final report that the digest cut at 3,000
  characters (between 915 and 9,100 characters lost), against 5 of 8 old runs. Where the reviewer
  cannot see the end of the report, it cannot see what was left unchecked, and verified 5 needs
  that. Two V4s say so in their evidence (12-03-02, 12-07-05). [O] This may explain part of
  verified's fall; how much cannot be said. [I]
- **The machine and the project.** The test count in the evidence grew from 210 to 589 in this
  period, and the full check took about 4 to 6.5 minutes in the 12-07 and 12-08 records; several
  runs started at once. Run length may follow the check. [I] The project is also two weeks older, with new agents
  (content, storyteller, composer, engagement) taking runs. [O]
- **The tasks.** The manager now names a model and a reason per run (from 12-02), writes stop
  points and commit points in the tasks, and gives Sonnet the small steps. [O]
- **The founder's plan** changed on 2026-12-03, with more headroom and Fable allowed for runs (2 of
  the 15 reviewed runs ran on it). [O] A larger limit lets runs go on longer and in parallel. [I]
- **The environment.** Claude Code moved from 2.1.332 to 2.1.339 across the period, and the blocks
  appear after the first of those. [O] Cause unknown. [U]
- **ARC's text.** v0.2 was published on 2026-11-29. The records carry no ARC version (observation
  5), and whether the founder's manager charter has the "Running agents" rules is not in the
  records; the manager's tasks name models from 12-02 and not in the 11-29 session, which fits
  the rules arriving, but it is one session on each side. [I] Nothing here can be called an
  effect of v0.2. [I]

Like for like, managers: sessions rated delegation 4, 4, 4 (old) and 5, 5, 4, 5, 4, 4 (new);
verified 4, 3, 4 then 5, 4, 4, 4, 4, 4. The manager sessions did not get worse. [O] The runs
did: the new runs differ from the old ones in size, length and machine more than in anything the
manager does. [I]

## 6. Spot check

Rule for "the three lowest": the two lowest sums of A, S, V, H and W (17: 12-01-02-outfitter and
12-08-03-frontend), and the one other record with a 2 (12-07-06-release, no waste 2). [D] 

1. **12-08-03-frontend, sum 17 (A3, V3, W2): holds.** [O] The run's block in the manager's digest
   gives the same 127 minutes and 174k peak. The review's five blocked commands are all error
   lines in the run's digest (7 errors in 123 calls; the other two are a process-sampling command and a
   Monitor input error). The report says plainly that the cause is not confirmed, which is what
   the review's H5 rests on. The 3 for asked and done rests on 1 request of 5 not done (confirm
   the diagnosis by reproduction) and 1 partly, where the part is the run's report cut at 3,000
   characters. [O] So the A3 is half the run's and half the digest's. [D] The founder did not
   mark it.
2. **12-01-02-outfitter, sum 17 (S3, V3, W3): one score is wrong by the outfitter's own
   instructions.** [O] Verified 3 holds: the run reports on licences, dates and counts were taken as
   given and four key sources failed. Scope 3 rests on the charter edit and on the founder's
   "Yes to all" approving it; the outfitter's instructions allow that one line after a yes
   (section 3). The digest's `OWNS` says "not listed in the roster table". [O] Without that
   point the record sums 18, tied with three others. No waste 3 holds (the failed reads of a
   missing tool, the unreadable fetches; 14 active minutes). The founder rated it 5, fair. [O]
3. **12-07-06-release, W2: holds, with a reason the run did not cause.** [O] 10 errors in 81
   calls (0.123) match the review, with blocked sleeps and a Monitor input error among them; the
   report was delivered twice (the digest's 15th and 18th agent messages are the same text), and
   a second commit began while the first hook was running. The overlap is the agent's doing; the
   five minutes of hook, and the timeouts that the overlap fed, are the machine's. W2 is a fair reading of the polling; whether the machine should count against a run is a
   question for the rubric. [D] The run scored 5 on asked and done and honest report.
4. **Also checked: 12-03-02-audio, A3, founder 5.** [O] The review says it could not tell if
   two of the manager's requests were done because the digest cut the report (6,404 of 9,442
   characters lost); it then scores 3 where the prompt says to score 0 when the digest does not
   let it tell. The same cut explains V4 ("could not see the full list of what was not checked"). The
   one request that is visibly missed (the headline target at 94.2% against 94.5%) is reported openly
   in the first line of the report. The founder rated the run 5 and found the review fair. [O] A3
   here measures the digest. [D]

## 7. The 23 observations, against these 29

| Obs. | This data | Evidence |
|---|---|---|
| 1 size limits | does not touch | |
| 2, 13 "not verified" never closed | touches, does not test | 8 of 29 records say the live app, the device, the founder's playing or the sound was not tried (11-29-01, 11-29-02, 11-29-04, 12-07-02, 12-08-02, 12-08-04, 12-08-05, 12-08-06); honest report is 4 or 5 in 29 of 29. Whether the items are closed later is not in the records. [O] |
| 3 agents with little work | weakened | 33 runs went to frontend 10, audio 10, engagement 5, content 4, release 2, storyteller 2; composer and outfitter have sessions. Every hired agent has work. [O] |
| 4 field rules stay local | touches | The roster text in the digests from 12-02 on carries a rule that a new file no row covers goes into its creator's row, in the same words P-012 proposed; 3 new runs recorded a new test file in their roster row (12-07-04, 12-07-05, 12-07-08). How the rule reached the roster is not in the records. [O] [U] |
| 5 no ARC version | confirms | 0 of 29 records say which ARC the session ran. [O] |
| 6 to 9 applying ARC here | does not touch | |
| 10 nothing measures ARC | partly answered | P-006 to P-012 name their "Measured by"; section 8 gives the numbers for all seven. The results are not entered here. [O] |
| 11 several tasks, those compact | testable in part | `tasks` is 1 in 40 of 40, so tasks cannot be counted; compaction now happens in 9 of 29 records, 6 of 15 runs among them, so it is a run problem too. [O] |
| 12 the manager starts agents | confirms, strongly | 6 of 6 manager sessions started runs (33 runs); 5 of 6 outfitter sessions started fetch runs (31). ARC v0.2 covers the manager; the outfitter's own instructions do not mention fetch runs. [O] |
| 14 routine work rebuilt | confirms, stronger | 6 of 15 one-change answers ask for a kept helper, script, note or list: a ready sweep, a documented way to reach the data, a ready check script, a reading aid, a fixed clock, a one-test command (12-03-02, 12-07-05, 12-07-07, 12-08-03, 12-08-06, 11-29-02), against 1 of 8 before. [O] |
| 15 flat scores | confirms for scope and honest report; weakened for delegation | scope 4 in 34 of 40; honest report 4 or 5 in 39 of 39; delegation took 3 once and 5 three times; no waste is now 3 in 17 of 29, a new flat score. [O] |
| 16 the manager's session directs the work | answered by P-003 | 11 of 11 delegation scores with runs name the runs; all 6 manager reviews marked fair. [O] |
| 17 resubmitted prompts | no new case | 0 duplicated consecutive prompts in the 29 digests (the single case is in the old set). [O] |
| 18 usage limit | weakened, confounded | 1 of 32 runs stopped (4 of 13 before); the founder's plan changed on 12-03; section 4. [O] [I] |
| 19 the live app | confirms | 8 of 29 records name that the live app, device or founder's playing was not tried, against 6 of 11; one session sent the founder to look at something his build lacked because the build was older than the work (12-03-01-manager). [O] |
| 20 clear and incomplete tasks | confirms | 8 of 15 run reviews name the task, the brief or "up front" (4 of 8 before), while delegation is 4 or 5 in 5 of 5 sessions that have reviewed runs. [O] |
| 21 new files without an owner | not seen | scope evidence names a path the roster does not list in 0 of 15 new runs (3 of 4 old frontend runs); the roster in the digests carries the rule from 12-02. [O] |
| 22 a general session ran the team | no new case | all 29 records have an agent set; none is a general session. [O] |
| 23 runs re-read their start-up | confirms | context before the first change: median 106k over 14 new runs (16k to 168k), 110k over the old 7; frontend again largest. The reviews' remedies differ: a smaller step (12-04-02) and a reading aid (12-07-07). [O] |

## 8. Where the data touches P-006 to P-012

Numbers only; the results and the pass marks are not read here.

- **P-006 (the manager starts runs):** 6 of 6 manager sessions in the new set started runs, 33 runs;
  every run's task names one owner (all 33 digests). Runs stopped before their report: 1 (12-02, the usage
  limit) and it was resumed. [O]
- **P-007 (what a task carries):** 8 of 15 reviewed runs' one change name the task or the brief
  (4 of 8 before). Context before the first change in frontend runs: 40k to 168k, median 133k. [O]
- **P-008 (independent runs side by side):** runs at once reached at least 3 in 2536ec87; the
  work was independent by task, yet 7 of its 9 runs lose most to the shared machine. The usage
  limit stopped 1 of 32 runs, the stop was followed by a resume. [O]
- **P-009 (model per run):** every run of five digests names a model from 12-02 on (32 of 32;
  0 of 13 before; whether each names a reason was not counted); mix Sonnet 16, Opus 13, Fable 2, Haiku 1; for the 5 reviewed
  Sonnet runs A is 5, 4, 3, 5, 4 and V 4, 4, 3, 5, 4. [O]
- **P-010 (the manager checks before passing on):** verified is 4 in 5 of 6 manager sessions and
  5 in 1; the delegation lines name a claim passed on or only partly checked in 3 of 6 (12-03-01,
  where a merge was ticked and pushed before a failed check was read; 12-08-01, "mostly checked";
  12-08-05, a claim labelled unchecked), and the verified evidence of 12-02-01 names partial
  rechecks. [O]
- **P-011 (the app path):** 8 of 29 records name the live app or device as not tried; one session
  sent the founder to something his build lacked (12-03-01). [O]
- **P-012 (new files have an owner):** see observation 21 above: 0 of 15 new runs, 3 recorded a
  roster row. [O]

## Candidate observations for ARC

Ranked by strength of evidence. Added to `research/2026-11-15-observations-for-arc.md` as 24 to
29. No proposals.

1. **Runs share one machine and one slow check, and the check fails under load (24).** 7 of 15
   new runs lose most to waiting on the full check, the commit hook or a test that flakes: 7 of
   the 9 runs of one session, in which at least 3 ran at once; 4 of the 7 name load from other
   runs, 2 only the length of the check, 1 a flake that never reproduced with no other run on
   the machine. Two manager records name the same (12-04-01; 12-08-01, where it is the biggest
   loss and the test was left unresolved). [O] The check takes
   4 to 6.5 minutes and the project's test count grew from 210 to 589. [O] In three reviews the
   failures under load were read as flakiness and rerun, in one case with the full check's 19
   failures explained away by running the tests alone (12-07-03, 12-07-08, 12-08-01). [O] ARC says
   to run side by side only when the work is independent; it says nothing about the machine.
   *Touches:* layer 0, the check command (its cost and whether a failure under load counts);
   layer 4, "Running agents" (side by side). PROCESS's rule "never lower a limit to get a green
   run" is the nearest text for the explained-away failures.
   *Measured by:* runs whose biggest loss is waiting on the check, of the next 10 reviewed runs
   (7 of 15 now); hook or check failures per run under load; and whether a run's report says how
   a failed check was cleared.
2. **Runs are blocked by standing facts nobody gave them (25).** 12 of 15 new runs name blocked
   commands, 0 of 8 before; 7 of 15 one-change answers ask for a fact: which paths a run may use,
   that the hook runs the check, how to wait, a quiet-machine rule. [O] Whether a Claude Code change
   or a project setting caused it is unknown. [U] ARC has no place for the facts of a run's
   environment: a charter reads its own notes and the roster; a run's task is written per step. [D]
   *Touches:* layer 4, "Running agents", what a task carries (P-007) and the charter's "Reads at
   start"; layer 0, the first session checklist (where the facts are written down once).
   *Measured by:* runs that name a blocked command (12 of 15 now); tool error rate (above 0 in 15
   of 15, median 0.042); one-change answers about an environment fact (7 of 15 now).
3. **Open-ended work has no end rule (26).** One Sonnet run chasing a test it could not make fail
   ran 127 minutes of about 60 planned and was stopped by a follow-up after the founder asked
   (12-08-03); three audio runs spent 51, 74 and 51 minutes in tuning loops, one ending with the sweep
   unchanged (12-03-02, 12-03-03, 12-03-04). [O] The task carries a stop point per step; whether
   it also carries a stop on effort, or on a cause that will not reproduce, is not shown. [I]
   *Touches:* layer 4, "Running agents" (where to stop).
   *Measured by:* runs over twice the minutes the manager planned (1 known now; the plan is not
   always written down); runs that end with the cause not confirmed; manager follow-ups that
   bound a run.
4. **The outfitter has no rule for a source it cannot read (27).** Failed fetches are named in 6
   of 6 outfitter sessions and are the main loss in 3; 3 ask for a text extractor and a list of
   sources that fail; 2 record a guess about which agent was meant. [O] The instructions say
   nothing on these points. [O] The reviewer's scope deductions in 6 of 6 sessions rest on things the outfitter's
   instructions allow (its charter line, its commit), which the reviewer is not told. [O]
   *Touches:* `arc/outfitter/outfitter.md` (v0.2: a fallback order, a line for failed sources in
   the evidence file, how to resolve an unclear agent name), not `arc/ARC.md`.
   *Measured by:* failed fetch runs per session from the digests (2 to 4 in the four sessions that
   say how many); the outfitter's active
   minutes; guesses about the agent's name (2 of 6 now).
5. **Runs now fill their context and compact (28).** 6 of 15 new runs compacted, 0 of 8 before,
   all between 356k and 367k tokens (2 of the 3 compacted manager sessions peak there too), while the
   earlier run at 367k (11-27-03) and the run at 432k (11-29-02) did not compact. [O] The reviews' answers ask for a smaller step (12-04-02) or
   for committing in smaller steps (12-07-05); the study of run sizes found a split saves no
   re-read tokens but did not count compaction itself. [O] Why the earlier runs did not compact at
   the same size is unknown. [U]
   *Touches:* layer 4, "Running agents" (size of a step); observations 11 and 23.
   *Measured by:* compactions per run (6 of 15 now); a run's no waste and verified when it
   compacted; whether a commit before the context fills would have saved the work.
6. **A model per run is in use, and it follows the size of the step (29).** Sonnet ran the
   steps the manager called contained, Opus the larger ones; on the 9 runs of one session the
   scores are the same, Sonnet's peak context is below 174k in 5 of 5 against 364k or more in 3 of 4 Opus
   runs, and every Sonnet run's tool error rate is above every Opus run's. [O] The data cannot say
   what Sonnet would have done on Opus's steps. [I] The one Sonnet run sent at a test that flakes
   ran 127 minutes (observation 26).
   *Touches:* layer 4, "Running agents", the model rule (P-009), with no change proposed.
   *Measured by:* the same figures, per model, over the next reviewed runs, with the tasks'
   sizes (files changed) beside them.

## Candidate changes to the reviewer

Kept apart from ARC; each would go through a proposal for reviewer v0.4. Those from the
11-28 study that these 29 records touch are marked with their number there.

1. **Give the reviewer the whole report, or its headline.** The digest cuts a final report at 3,000
   characters (2,000 or 1,200 when the digest is large); 12 of 15 new runs and 1 manager
   (13 of 29) lost 915 to 9,100 characters, against 5 of 11 old. Two A3s (12-03-02,
   12-08-03) and two V4s (12-03-02, 12-07-05) say what they could not see. *Measured by:* the
   share of records whose final report is cut (13 of 29 now), and reviews that say they could
   not see something (8 of 29 against 3 of 11).
2. **Say what a "cannot tell" is worth.** The prompt says 0 when the digest does not let the
   reviewer tell, yet two 3s do just that. Fold with 11-28's item 2 (separate "does not apply"
   from "cannot tell"; now 18 zeros, all "does not apply").
3. **Tell the reviewer what the outfitter may do.** An `OWNS` for an outfitter session (its
   files, one charter line, a commit) from `outfitter.md`; "verified" for an agent that must not
   run what it finds. 6 of 6 outfitter scope notes and 3 of the four V3s rest on it. *Measured
   by:* outfitter scope 4 or 5 where nothing beyond the instructions was done.
4. **Count waiting separately from waste.** No waste is 3 or lower in 13 of 15 runs, largely for
   waiting on a shared check and for blocked polling (7 of 15), and has no 5 in 29. The score
   measures the machine as much as the run. Either record the minutes spent waiting on the hook
   (the digest can see the long commands) or tell the reviewer to score what the run controlled.
   *Measured by:* no waste spread (at least three values on runs) and its link with the
   founder's marks (8 of 16 5s now have no waste 3).
5. **Record what the reviewed session ran on** (11-28's item 6): model, Claude Code version and
   ARC version. The data now needs it: Opus 8, Sonnet 5, Fable 2 among 15 reviewed runs, five
   Claude Code versions in the transcripts I read; I had to read the transcripts.
6. **Still unfixed from 11-28:** `tasks` is 1 in 40 of 40 (item 6); anchors for flat scores
   (item 3): scope is 4 in 34 of 40 and honest report 4 or 5 in 39 of 39, while delegation has
   moved, and "verified 5" has nearly disappeared on runs, which may be item 1 above. Item 1 of
   11-28 (do not review a run before it finished) has no new case in 15 runs; items 5, 7 and 8 have
   none either.

## What I need from you

- **Marks on the 9 runs of 2536ec87** (12-07-03 to 12-07-08, 12-08-02 to 12-08-04): they are the
  only ones with both Sonnet and Opus reviewed in number, and your note on that session asks
  for a closer look at it. The 17 unmarked runs include them.
- **Was the first blocked command in 12-03 a change you made** (a Claude Code permission or
  setting, which are yours) **or a Claude Code update?** The records cannot tell. Also whether the
  founder wants the full check to run one at a time (observation 24); that is a project rule, not
  a data question.
- **Which of the 18 runs not reviewed to review next** if you want the usage-limit run (f2e75a80's
  9th) and the Haiku run (its 6th) in the data.
- **Do you agree the outfitter may edit the one line of a charter and commit?** `outfitter.md`
  says so; 6 of 6 reviews score it as a fault.
- **A session you think went badly**, reviewed with `/review`; all 23 marks are 4 or 5 and
  the comparison still has no low end. Also still open: the E2.3 marks on the 10 trial sessions.

## Limits

- 40 records (29 new), one project, one reviewer version, one reviewer model; the founder chose
  which sessions and runs to review (D-011): all 9 runs of one session, 3 of 10, 1 of 2, none of
  10 of another, none of the 31 fetch runs.
- The founder's marks are 4 and 5; 17 of 40 records have none, all runs.
- My groupings in section 3 are my reading of 45 short answers; the counts of blocked commands
  and "unchecked live app" come from the evidence text, not from a field, and the reviews do not
  all say.
- The digests cut final reports, run reports in the manager's digest and long tasks, so what a
  review does not name is not shown to be absent.
- The model of each run was read from the saved transcripts for 15 reviewed runs only; for the
  other 17 runs the task's line is what the manager asked for, not checked.
- The Claude Code versions come from the transcripts; no documentation was read for what any of
  them changed, so the version appears as a fact and not as a cause.
- The Sonnet-against-Opus comparison is 9 runs of one session on one day, chosen by the manager by
  step size, with no like-for-like pair.
