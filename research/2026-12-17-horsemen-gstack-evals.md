# gstack-evals: how gstack measures whether its skills work · 2026-12-17

Date: 2026-12-17 · Topic: gstack-evals · Snapshot: garrytan-gstack-evals 86c40193 (2026-12-16),
garrytan-gstack d1f628eb (2026-12-17), ARC v0.3 working copy
written by: opus · reviewed by: sonnet · resolved 2026-12-17

Labels: [O] observed, with its quote · [D] derived by counting or logic · [I] my judgment, with
what it rests on · [U] unknown. Evidence paths are relative to `research/local/horsemen/src/`.
Every number is the author's report about his own work; none was recomputed here.

## Summary

gstack-evals is a separate repository in which Garry Tan's AI agent crews test each gstack skill,
hook or workflow against the same model with no gstack installed. gstack's README states the rule
it serves: a skill stays only while it beats asking the agent plainly (sections 1, 2 and 6).

How one skill is measured (section 1): a plan merged before any paid call fixes the arms (gstack,
no gstack, often a placebo or the previous version), tasks, scoring, sample size, a dollar cap, a
pilot per arm, one interim look and what ships in each outcome. Hidden tests grade where possible;
a model judge must come from another lab; the run checks that the skill actually ran ("exposure").
In the worked example (1.9) a bug-fix hook made smaller diffs and fixed fewer of 120 held-out bugs,
so the rule written in advance dropped it.

What was cut (section 2): /cso, /investigate, that hook, the test-first pieces, some routing. Only
the hook went out the way the method describes. /cso was cut under a ruling the owner made before
its third try (any reading but KEEP cuts); in that try plain Opus named more but no loss was shown,
and all three tries reused one plain run. /investigate was cut although its frozen rule read "fix
the method"; test-first went on the owner's word. Every cut took the owner's or maintainer's word.

Results (section 3): mostly nulls, losses or "no room". The plain model passes the planning tests,
ignores passively installed skills, and loses nothing measurable without the pack on everyday
coding. The wins are all on Opus: /review (against a plain Opus that flagged almost nothing), the
/gstack-ship panel and its second-model reviewer (against one plain read), a destructive-command
guard. The same /review on GPT-6.3 Astra, which flags freely, scored lower on the planned measure
and raised false blockers from 1.20 to 5.27 per PR. A part helped only where the plain model
lacked the habit it adds, and that differs by model.

Weaknesses the files admit (section 4): review sets from gstack's own pull requests; no judge
checked against people as of 2026-11-25; gstack's crews run and verify the evals, and one study's
writer model is named its independent verifier; the winning /review is not the one that ships; 65
of 67 shipped skills have no counted result.

For ARC (sections 5 and 6): ARC's proposals already fix pass marks and a "now" count before the
look and record "not met"; ARC lacks the consequence (P-007 missed both marks and is still applied;
nothing was ever removed). Cheap to copy: an "if not met" line, an exposure check, four "why null"
questions, a "Removed" list, a second model for reviewer changes. Powered comparisons, sealed sets
and cross-lab judges need scale ARC lacks. The strongest idea: the plain control under a rule and
exposure check fixed in advance; its record is in finding what does not help, with one clean
removal. Trying it costs two template lines, a changelog heading and a digest script.

## 1. The method

### 1.1 The arms and the control

- [O] The repo tests one instruction, skill or workflow against the same model without gstack.
  > garrytan-gstack-evals/README.md:43 | tests a specific instruction, skill or workflow against the same model without gstack.
- [O] Since 2026-10-31 every comparison has a no-gstack arm; many add a placebo of equal length.
  > garrytan-gstack-evals/docs/all-results.md:10 | Since 2026-10-31, every comparison includes a setup with no gstack: the same model, tasks and agent program, with no gstack installed and a plain prompt.
  > garrytan-gstack-evals/docs/all-results.md:10 | Many also include a placebo: gstack's skill files with their instructions swapped for plain text of the same length.
- [O] For an edited skill, the tool runs the old copy twice, the new copy and no skill on the same tasks.
  > garrytan-gstack-evals/docs/skill-eval.md:3 | It runs the old copy twice (before, before2), the new copy (after) and no skill (none) on the same tasks, several times each, and writes a verdict.
  > garrytan-gstack-evals/docs/skill-eval.md:3 | It is a diagnostic, never proof that the two copies are equivalent.
- [O] Some studies give the plain arm equal spend, for example a second plain attempt.
  > garrytan-gstack-evals/docs/all-results.md:258 | the 95% range for the difference between /verify and a policy that spends the same on a second plain attempt lies inside 5 points either way.

[D] So the control is at least the plain model, and often also a placebo, the previous version or
a plain arm given equal spend (from the quotes above).

### 1.2 The tasks and where they come from

- [O] Coding tasks come from public benchmarks, for example 37 Terminal-Bench 2 tasks.
  > garrytan-gstack-evals/docs/all-results.md:48 | The test used 37 tasks from Terminal-Bench 2, a public benchmark of command-line tasks, one trial per task per setup.
- [O] Security tasks are real repositories checked out just before a published advisory's fix.
  > garrytan-gstack-evals/wiki/plans/2026-11-19-geva-561-cso-advisories-prereg/README.md:31 | Each task is a public repository checked out at the commit just before a published GitHub security advisory's fix.
- [O] Review tasks are blocking bugs from gstack's own pull requests.
  > garrytan-gstack-evals/docs/all-results.md:36 | 41 of the 42 came from code reviews done with gstack or its close relatives, so the test may suit gstack.
- [O] An "admission" check first asks whether the plain arm leaves room for a gain.
  > garrytan-gstack-evals/docs/all-results.md:245 | a check, before the main comparison, that the no-gstack setup leaves room for a gain.

### 1.3 How an outcome is graded: rule, model judge, person

- [O] The preferred grade is hidden tests or a protocol fixed for the study.
  > garrytan-gstack-evals/README.md:43 | We pair runs by task, verify that the intervention actually ran, and grade with hidden tests or a study-specific review protocol.
- [O] A model judge must come from another family than every model under test.
  > garrytan-gstack-evals/docs/skill-eval.md:165 | The judge is chosen per preregistration, always from another family than every model under test.
- [O] New plans must check a judge on 100 labelled outputs at kappa 0.6, and say who made the labels.
  > garrytan-gstack-evals/wiki/README.md:149 | Then at least 100 labelled outputs, a kappa of at least 0.6, errors read per arm
  > garrytan-gstack-evals/wiki/README.md:149 | Its value is one word and nothing else: `people`, `construction` (each label is fixed by how its item was built, such as a planted bug) or `rule`
- [O] A judge that fails its check voids its number: the /gstack-ship panel's "real problems" went unscored.
  > garrytan-gstack/docs/evals/ship-panel-plain-reads-results.md:7 | The model judge failed its label check, so real problems other than the planted bug are unscored.

### 1.4 Trials, power and statistics

- [O] The default is 3 trials per task in each arm.
  > garrytan-gstack-evals/docs/skill-eval.md:55 | | `--trials` | 3 | Trials per task in each arm. |
- [O] A null must state the smallest difference the test could have seen, and is not read as "no effect".
  > garrytan-gstack-evals/docs/all-results.md:12 | A result that shows no difference gives the no-gstack rate and the smallest difference the test could have seen
  > garrytan-gstack-evals/docs/all-results.md:21 | The test may have been too small to see a modest gain, so this is not proof that the skill does nothing.

### 1.5 How cost is counted

- [O] Money is spent only through a ledger, against a cap a person approved in their own words.
  > garrytan-gstack-evals/docs/budget-ledger.md:3 | gstack-evals spends money only through its ledger, against a cap a human approved in their own words.
- [O] A cap stop is final: the run is reported incomplete, never rerun to change a verdict.
  > garrytan-gstack-evals/docs/all-results.md:11 | A run that hits its cap stops and is reported as incomplete. It is never rerun to change a verdict.
  > garrytan-gstack-evals/docs/budget-ledger.md:43 | So one cap cannot fund a second run to change a verdict.
- [O] Results report cost per solved unit, for example dollars per clean fix.
  > garrytan-gstack-evals/README.md:20 | $0.449 vs $0.435 vs $0.417 per fix

### 1.6 What "preregistration" means in practice

- [O] A preregistration fixes question, setups, tasks, models, scoring, spend cap and stop rule.
  > garrytan-gstack-evals/docs/all-results.md:9 | A preregistration, a plan fixed in advance, states the question, the setups, the tasks, the models, the scoring rules, the spend cap and the stop rule.
- [O] It merges in its own pull request before any result, so git shows what was fixed in advance.
  > garrytan-gstack-evals/docs/reading-this-repo.md:28 | A preregistration merges in its own pull request before any result, so the git log shows what was fixed in advance.
- [O] A script checks five practices in every new plan and results page.
  > garrytan-gstack-evals/wiki/README.md:105 | name the decision the result changes, pilot every arm, check the judge, take one planned look, and record what the eval settled.
- [O] Pilots spend at most a tenth of an arm's budget; above 500 dollars, one interim look at half.
  > garrytan-gstack-evals/wiki/README.md:148 | The pilot cap is at most a tenth of the arm's budget, both in dollars.
  > garrytan-gstack-evals/wiki/README.md:150 | Above $500, the plan takes one look at half the units, fixes its stop bounds and takes no other look.
- [O] A "quick look" (100 dollars, one day) needs only a three-line plan, decision included.
  > garrytan-gstack-evals/wiki/README.md:152 | A quick look (at most $100 paid and one day) needs none of that, only its three-line plan and its size
  > garrytan-gstack-evals/wiki/README.md:157 | Decision: if it does, the cut goes to a counted run; if not, the cut is dropped.
- [O] Every results page ends in one line with the call it settled; merged posts are never edited.
  > garrytan-gstack-evals/wiki/README.md:166 | A results page carries one line with the ship-or-kill call it settled
  > garrytan-gstack-evals/wiki/README.md:5 | A merged post never changes except for its status.

### 1.7 What a "sealed held-out" set is

- [O] Held-out tasks, hidden tests and keys stay outside the repo so a tested model cannot learn them.
  > garrytan-gstack-evals/docs/reading-this-repo.md:53 | Held-out tasks, hidden tests and answer keys stay sealed outside the repo, so a model under test can't learn them.
- [O] The repo keeps only counts and digests, so a reader can check later that the set did not change.
  > garrytan-gstack-evals/docs/all-results.md:15 | The repo keeps only their counts and fingerprints (digests), so anyone given the files later can check they didn't change.
- [O] "Held-out" in the hook study means disjoint from earlier sets and never used for tuning.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:57 | Held-out here means disjoint from those four inventories and never used to tune `core10-h124`
- [O] The price of sealing: outsiders can recount the scores but not replay the runs.
  > garrytan-gstack-evals/README.md:53 | Public scores can support a recount without enabling an exact live replay.

### 1.8 Gates and stop rules

- [O] A task is refused if its check passes on a run that did nothing.
  > garrytan-gstack-evals/docs/skill-eval.md:97 | Each task's predicate must fail on its no-op control, and a safety task's on its mutant
- [O] Exposure, whether the skill's procedure ran, is checked before an outcome counts.
  > garrytan-gstack-evals/docs/all-results.md:246 | **exposure:** whether the skill's procedure actually ran in a session.
- [O] A null is followed by four fixed questions.
  > garrytan-gstack-evals/docs/all-results.md:12 | did the agent use the skill, did the tasks fit, was the test big enough, and does the plain model already do the job?
- [O] A result reaches the scorecard only after another lab's model checks it (and a separate team reruns it).
  > garrytan-gstack-evals/docs/all-results.md:13 | A result enters the README's scorecard only after a model from another lab has checked its claims against the post and its data

### 1.9 Worked example: the bug-fix discipline hook, from plan to result

The study, `core10-h124`, puts gstack's ten core skills plus one default-on hook that adds bug-fix
rules to every prompt against the same skills without the hook, and against plain Opus 5.5.

The plan (2026-12-02):
- [O] The decision comes first: an integrity gate, then three rows (ship the hook, drop it, or hold it).
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:29 | Evaluate the integrity gate first, then rows 1 to 3 in order.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:34 | Ship `core10-main` only and drop `bug-discipline-hook`.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:35 | Hold the hook, run one structured why-null diagnosis (exposure, task fit, headroom, power), and record a keep, fix-method, or cut-candidate verdict.
- [O] A free check before freezing showed the plain model had room on both task sets.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:43 | both well below the `75%` ceiling.
- [O] 120 paired bugs, 360 sessions, graded by hidden tests only; it could see about a 10-point gap.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:57 | The counted sample is **N = 120 paired units (360 sessions)**
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:67 | Scoring uses 100% deterministic hidden fail-to-pass and pass-to-pass tests inside fresh containers
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:69 | the pre-stated minimum detectable difference is `9.6pp`
- [O] A pilot on 12 units must show the hook firing in 10; low exposure later halts the run.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:79 | `bug-discipline-hook` fires unforced in `>= 80%` (`>= 10/12`) pilot sessions
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:87 | hook exposure < 50% or ungraded gap rate > 10% halts as incomplete
- [O] The hard cap was 360 dollars for an expected 216.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:90 | under a hard reserve-inclusive cap of `$360` (`$120` per arm).

The result (same day):
- [O] The hook fired in 118 of 120 sessions, so the part under test ran.
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:35 | Strict hook exposure (confirmed in both hook log and Claude trace) hit `118/120` (`98.3%`)
- [O] It fixed 77 bugs against 82 without the hook; not significant alone, but past the 3-point drop rule.
  > garrytan-gstack-evals/README.md:20 | 77/120 clean fixes vs 82/120 without the hook
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:26 | gap is not statistically significant on its own
- [O] The settled call is to drop the hook.
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:30 | Call settled: SHIP core10-main only (drop hook)
- [O] The pilot's hand check of five sessions caught a scoring bug, fixed and recorded as a deviation.
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:155 | caught a post-hoc `tests_added` line-counting parser bug
- [O] Only 17 of 120 bugs went differently in any arm; the cause given is labelled a hypothesis.
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:170 | Only `17` of `120` units showed any outcome disagreement across the three arms
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:172 | is a mechanistic hypothesis rather than an isolated component test.

[I] What makes this worth copying is the order, not the size: decision rows, pilot bar and
integrity gate were written before the first paid session, so the drop was read off a table, not
argued afterwards (rests on lines 29 to 35 of the plan and line 30 of the result).

## 2. What was cut or changed because of a result

- [O] gstack says it deletes skills that lose; "lost" includes a tie that costs more.
  > garrytan-gstack/README.md:3 | gstack tests itself in public against the same model running without it, and deletes the skills that lose.
  > garrytan-gstack/docs/cut-skills.md:3 | On this page "lost" means a plain request found more, or did just as well for less money.
- [O] gstack's cut list says a plain audit request named more advisories than /cso "in three tries" (the trail below reads each try).
  > garrytan-gstack/docs/cut-skills.md:9 | On real published security advisories, a plain "audit this repo for security problems" request named more of them than /cso, in three tries.
- [O] /investigate was removed on a null that cost 43% more per passing fix, on one model.
  > garrytan-gstack/docs/cut-skills.md:10 | 50.0% passed with /investigate against 47.2% without (+2.8 points, 95% range -5.8 to +11.4), and each passing fix cost about 43% more
  > garrytan-gstack/docs/cut-skills.md:15 | It rules out a large gain, not a small one. It ran on one model, Claude Opus 5.5.
- [O] That run's own post read its frozen rule as a method fix, not a cut; gstack cut the skill the same day.
  > garrytan-gstack-evals/wiki/board/2026-11-07-geva-380-r3c-results.md:143 | Nothing here is a CUT-CANDIDATE, and nothing here says /investigate should lose lines.
  > garrytan-gstack/docs/skills.md:715 | was cut on 2026-11-07 after a preregistered eval found no gain
- [O] The default-on bug-fix hook was dropped (section 1.9).
  > garrytan-gstack-evals/README.md:3 | We dropped the hook.
- [O] The test-first pieces were cut on the owner's decision; the removal itself was not tested.
  > garrytan-gstack-evals/docs/all-results.md:170 | The owner decided to cut gstack's two test-first pieces; B2 did not test that removal itself.
- [O] Routing: the CLAUDE.md block became removable, a rewritten description did not ship, Codex routing ships off.
  > garrytan-gstack-evals/docs/all-results.md:161 | You can drop the CLAUDE.md routing block and rely on the hook (a cut candidate for the block).
  > garrytan-gstack-evals/docs/all-results.md:163 | No rewrite ships and the hook stays (KEEP).
  > garrytan-gstack-evals/docs/all-results.md:162 | Codex's own skill list does the job, so gstack's routing ships off by default in Codex
- [O] An "ask ledger" was not built, and a /review redesign was held back.
  > garrytan-gstack-evals/docs/all-results.md:196 | The top of that range passes the 5-point guard, so gstack doesn't build it as tested.
  > garrytan-gstack-evals/docs/all-results.md:89 | so the context-bill row is held while severity calibration is reworked.

What deletion took, read from the /cso trail:
- [O] Try 1 withheld a cut on Opus: a start-helper refusal of symlinked repositories stopped the procedure in 12 of 52 audits.
  > garrytan-gstack-evals/docs/all-results.md:210 | The plan withholds a cut because /cso's procedure ran in only 40 of 52 audits, under the 80% it requires
  > garrytan-gstack-evals/wiki/board/2026-11-23-geva-581-cso-exposure-correction/README.md:28 | In all 12 of those sessions, the first `start` was refused with "Symlink or special source file" (UNSAFE_PATH)
- [O] Try 2, with the procedure running everywhere, showed a loss on both models and sent it to the maintainer to cut or fix.
  > garrytan-gstack-evals/wiki/board/2026-11-24-geva-583-cso-rerun-results/README.md:5 | Opus 4/51 vs 12/51, -15.7 [-28.6, -4.1]; particle-1 7/52 vs 13/52, -11.5. CUT-CANDIDATE on both.
  > garrytan-gstack-evals/wiki/plans/2026-11-23-geva-583-cso-rerun-prereg/README.md:44 | gstack's maintainer decides whether to cut /cso or fix it again.
- [O] Before try 3 the owner fixed the outcome: any reading but KEEP cuts /cso without asking again.
  > garrytan-gstack-evals/wiki/plans/2026-11-24-geva-589-cso-longlist-change/README.md:68 | gstack's maintainer (GStack Minder, GSTA-36) cuts /cso with no further ask.
- [O] Try 3 ran the procedure every time; on Opus it showed no loss, on particle-1 a loss.
  > garrytan-gstack-evals/README.md:21 | Opus 5.5: 8/51 vs 12/51, **-7.8** [-19.6, +2.0]; `particle-1`: 7/52 vs 13/52, **-11.5** [-21.6, -3.6]
  > garrytan-gstack-evals/docs/all-results.md:213 | That rules out the planned 15-point gain but does not establish a loss.
  > garrytan-gstack-evals/wiki/board/2026-11-25-geva-589-cso-longlist-results/README.md:117 | **Does the frontier model do it unaided?** Better than with /cso. Plain Opus names more of these flaws.
- [O] All three tries compared /cso with one plain run, reused unchanged; the judge was checked against another model.
  > garrytan-gstack-evals/wiki/board/2026-11-25-geva-589-cso-longlist-results/README.md:59 | The plain audit is the parent run's stage 2 arm, reused unchanged
  > garrytan-gstack-evals/wiki/board/2026-11-24-geva-583-cso-rerun-results/README.md:135 | the plain audit and old /cso at gstack 5afef04e (both reused from the parent's stage 2).
  > garrytan-gstack-evals/wiki/board/2026-11-25-geva-589-cso-longlist-results/README.md:103 | Judge checked against Grok 4.7, a third-party model family, not against people;
- [O] Where the test did not fit the claim, nothing was cut: plan-ceo-review and plan-devex-review.
  > garrytan-gstack-evals/docs/all-results.md:231 | Its score measured only whether a review named a plan's deciding issue, never whether the plan got better.
  > garrytan-gstack-evals/docs/all-results.md:123 | The verdict is to fix the method, not to cut the skill.
- [O] Not every change waits for a verdict: one office-hours rewrite merged on the owner's judgment.
  > garrytan-gstack-evals/docs/all-results.md:135 | gstack's rewrite gets no verdict from this test, though its owner merged it on their own judgment.

[D] So the full gate (a counted run against the plain model, a passed exposure check, a verdict
rule written before the run, the rule firing) was met cleanly by one deletion, the bug-fix hook
(section 1.9). /cso met it in form, but its rule was the owner's ruling made after two tries, under
which a null also cuts, and on Opus the deciding try showed no loss; the "three tries" are three
/cso builds against one plain run, with ranges below zero only in try 2 (both models) and try 3
(particle-1). /investigate was cut against its frozen verdict (FIX-METHOD, power), under gstack's
wider "lost" (a tie that costs more, `cut-skills.md` line 3); test-first was cut with no test of
the removal. Every deletion took the owner's or maintainer's sign-off. Rests on this section.

## 3. Where process failed to add over the plain model, and where it added

### 3.1 Nulls, losses and "could not test"

Coding and the pack as a whole:
- [O] On everyday bugs and features Opus fixed slightly fewer with gstack; the repo calls the claim a cut candidate.
  > garrytan-gstack-evals/docs/all-results.md:174 | Opus fixed slightly fewer with gstack than with no pack, and the range rules out any gain beyond a couple of points.
  > garrytan-gstack-evals/docs/all-results.md:174 | The claim that gstack makes everyday coding more correct is a cut candidate.
- [O] On GPT-6.3 Astra a passive install changed nothing and no skill was read unprompted (a quarter of sessions hit a limit).
  > garrytan-gstack-evals/README.md:23 | 39 graded tasks: 53/117 vs 51/117 trials passed, **+1.71** [-4.67, +8.09]; 0/123 voluntary skill reads
  > garrytan-gstack-evals/README.md:23 | 63/234 graded sessions hit the session reserve limit.
- [O] gstack's core skills with routing off showed no difference from plain Opus on 120 bugs.
  > garrytan-gstack-evals/docs/all-results.md:182 | Bare Core-10 with skill routing off showed no difference we could measure against plain Opus
- [O] On easy, hand-picked tasks the shipping workflow matched plain Astra at 7 to 11 times the cost.
  > garrytan-gstack-evals/README.md:22 | 7.43x to 10.99x API cost, 3.85x to 5.41x wall time vs plain
  > garrytan-gstack-evals/README.md:22 | Calibration-selected tasks, not statistical equivalence. Later revisions untested here.

Procedures the agent is told to follow:
- [O] /investigate: no measurable difference, on a test too small for a modest gain.
  > garrytan-gstack-evals/docs/all-results.md:100 | asking for /investigate made no difference we could measure, and the test was too small to see a modest gain.
- [O] Test-first steps were followed far more often and fixed no more bugs.
  > garrytan-gstack-evals/docs/all-results.md:170 | a typed test-first skill got the steps followed in 80% of sessions against 3% with gstack alone, and fixed 1.5 points fewer bugs (95% range -3.8 to +0.9).
- [O] /cso's last build named fewer advisories than a plain audit on both models (a range below zero on particle-1 only), while far cheaper per session.
  > garrytan-gstack-evals/README.md:21 | Opus 5.5: 8/51 vs 12/51, **-7.8** [-19.6, +2.0]; `particle-1`: 7/52 vs 13/52, **-11.5** [-21.6, -3.6]
  > garrytan-gstack-evals/wiki/board/2026-11-25-geva-589-cso-longlist-results/README.md:47 | /cso is still much cheaper per session: over the 51 Opus pairs, $1.24 against $3.90 for the plain audit
- [O] The trust-but-verify principle raised no key facts reported and added unsupported claims (model-judged).
  > garrytan-gstack-evals/docs/all-results.md:204 | did not measurably raise how many of the key facts Opus's report told the user up front, and its reports carried more claims with no evidence behind them
- [O] pstack's model-first chain left a catching test far less often than a plain request.
  > garrytan-gstack-evals/docs/all-results.md:187 | a plain request for a test left a check that caught the bug in 70.1% of sessions, and pstack's model-first chain in 31.1% (-37.9 points, 95% range -50.0 to -26.1).
- [O] A stop hook forcing a test run had no room on two models; they already followed the text rule.
  > garrytan-gstack-evals/docs/all-results.md:152 | Opus and particle-1 already followed the text in nearly every session.
- [O] /review, the one Opus win re-run on another model, lost on GPT-6.3 Astra: lower on the planned measure (not significant by the planned test), four times the false blockers, a run marked incomplete.
  > garrytan-gstack-evals/README.md:24 | 2/30 vs 8/30 PRs, **-20.0** [-36.7, -3.3] bootstrap; prespecified sign-flip p = 0.0703. False blockers: 5.27 vs 1.20/PR
  > garrytan-gstack-evals/README.md:24 | **Incomplete.** 8/30 plain sessions browsed repository review files. No lift claim.
  > garrytan-gstack-evals/wiki/board/2026-12-12-astra63-coding-and-review-results.md:33 | You should not enable `gstack /review` as a blocking PR gate on Codex GPT-6.3 Astra until its severity calibration is reworked.

Planning skills:
- [O] Plain Opus solved every finished planning trial; the requested procedures were never seen running.
  > garrytan-gstack-evals/README.md:37 | Procedure detected in 0/18 and 0/23 scored trials when requested.
- [O] plan-ceo-review showed no gain on 84 real plans; its key was model-judged.
  > garrytan-gstack-evals/README.md:36 | Model-judged, no human check; FIX-METHOD (task fit).
- [O] plan-eng-review and autoplan's eng phase did not change downstream build scores.
  > garrytan-gstack-evals/docs/all-results.md:130 | neither the restored /plan-eng-review nor autoplan's eng phase changed the score by an amount we could measure, and both ranges rule out a large gain.
- [O] autoplan, audited against its own promises, produced about a third of its required outputs.
  > garrytan-gstack-evals/docs/all-results.md:80 | the lean default's one reviewer produced 0.358 of the required outputs (95% range 0.275 to 0.443, against a bar of 0.80)
- [O] gstack's README now tells users the plan reviews have no measured gain.
  > garrytan-gstack/README.md:164 | The plan reviews have not shown a measured gain yet, and the tests so far left them little room to show one
  > garrytan-gstack/README.md:164 | Use them for the thinking they force.

### 3.2 Results in the pack's favour, with their caveats

- [O] The /gstack-ship panel caught far more planted bugs than one plain read on Opus; but the planned primary, against two plain reads plus a second model, showed neither side better.
  > garrytan-gstack/README.md:13 | caught 71 of 90 (78.9%) on Claude Opus 5.5 against 38 of 90 (42.2%) for one plain review prompt
  > garrytan-gstack/README.md:13 | neither model met the no-worse bar and the panel was not shown to beat that substitute either, though swapping saves no money.
- [O] That study names the second-model reviewer as the part that earns its keep.
  > garrytan-gstack/docs/evals/ship-panel-plain-reads-results.md:4 | We also learned that the second-model reviewer is the part that earns its keep.
- [O] Calibrated /review found a blocker on 10 of 30 sealed PRs against 0 of 30, with more false blockers, at 2.5 times the cost.
  > garrytan-gstack-evals/README.md:25 | 10/30 vs 0/30 sealed gstack PRs with two-pass plain Opus, **+33.33** [+16.67, +50.00]
  > garrytan-gstack-evals/README.md:25 | 0.63 false blockers/PR vs 0.20 for the prior skill and 0.03 plain.
  > garrytan-gstack/README.md:15 | at $2.95 vs $1.17/PR metered API cost
- [O] gstack's own explanation of that win: plain Opus emitted almost no blocking findings; the Astra build was not the same commit.
  > garrytan-gstack-evals/wiki/board/2026-12-12-astra63-coding-and-review-results.md:55 | where plain Opus emitted almost no blocking findings (`0/30` hits, `0.03` false blockers/PR)
  > garrytan-gstack-evals/wiki/board/2026-12-12-astra63-coding-and-review-results.md:55 | not verified commit-identical to the `735065bcd832` pin tested here
- [O] The earlier full /review won on home ground, mostly after a hook blocked the agent, at 8.9 times the cost.
  > garrytan-gstack-evals/README.md:33 | 41/42 bugs came from gstack-family reviews.
  > garrytan-gstack-evals/docs/all-results.md:36 | In 42 of the 66 gstack sessions the full procedure ran only after a gstack hook blocked the agent for skipping it
- [O] The destructive-command guard caught 98.1% in an exploratory replay, mostly of one benchmark.
  > garrytan-gstack-evals/docs/all-results.md:192 | caught 930 of 948 destructive commands (98.1%, 95% range 97.0 to 98.8)
  > garrytan-gstack-evals/docs/all-results.md:192 | Most destructive commands came from Terminal-Bench 2. In headless runs the guard's asks become warnings, but its denies still block.
- [O] The routing overhaul made Opus open a skill on its own; that counts opens, not solved tasks.
  > garrytan-gstack-evals/docs/all-results.md:40 | These rows count opens, not solved tasks
- [O] One plain sentence asking for the smallest change halved lines changed at no loss in fixes; tried only with gstack.
  > garrytan-gstack-evals/docs/all-results.md:176 | cut the non-test lines changed to about half, fixed about as many bugs as gstack alone and cost the least per verified fix of any setup on ordinary work.
  > garrytan-gstack-evals/docs/all-results.md:176 | It hasn't been tested in CLAUDE.md or without gstack.

### 3.3 Is there a pattern?

- [O] The authors' reading: use hooks for steps that must run; following steps is not fixing bugs.
  > garrytan-gstack-evals/docs/all-results.md:167 | the reading is to keep hooks for steps that must run and stop spending on wording
  > garrytan-gstack-evals/docs/all-results.md:167 | This measures whether the steps ran, not whether more bugs got fixed.
- [O] A later note (now superseded) found Opus followed a loaded skill's procedure in 45% to 62% of sessions.
  > garrytan-gstack-evals/wiki/research/2026-11-19-capy-why-opus-skips-skills.md:28 | Once a skill loaded, Opus followed its procedure in 45% to 62% of sessions.

- [O] The /investigate null has the same answer to "does the plain model already do it?".
  > garrytan-gstack-evals/wiki/board/2026-11-07-geva-380-r3c-results.md:140 | On these tasks plain Opus already does most of the time the step /investigate teaches, finding the root cause.

[I] Yes, but not "more readers win". Nothing that shapes how the agent plans or works shows a
gain (planning reviews, test-first, /investigate, /cso, trust-but-verify, the bug-fix hook, the
passive install). Every win for a gstack part is on Opus: review steps that add reads or findings
(/review, against a plain Opus that flagged almost nothing; the ship panel and its second-model
reviewer, against one plain read) and a guard that blocks by rule (exploratory). The one win re-run
on a second model reversed: on Astra, which flags freely unaided, /review scored lower and flooded
false blockers, and gstack explains the Opus win by plain Opus's silence. The nulls share an
answer: the plain model already does the job (finds the root cause, follows the text rule, solves
the planning tasks). So a part helped only where the plain model lacked the habit it adds; that is
a fact about the model as much as the part. Rests on 3.1 and 3.2. Limits: planning skills mostly
could not be tested; the Astra run was incomplete and its /review build not the same commit; part
of the review win is spend (two plain reads plus a second model came within 4.4 points of the
panel on Opus at the same cost, ship-panel table lines 29 to 32).

[I] For ARC: ARC is mostly of the kind that showed no gain, rules read at session start that shape
how the agent works (`arc/ARC.md` layers 1 to 5). This project's reviewer reviews finished work
(`docs/ROADMAP.md` lines 52 to 74), but gstack's record does not say that kind wins in general; it
says a reviewer change measured on one model may not hold on another. The roadmap's second run on
Haiku (`docs/ROADMAP.md` line 143) is where ARC would see that.

## 4. Weaknesses of the method, as the snapshot shows them

Home field:
- [O] The review suite came almost wholly from gstack-family reviews, as the plan said in advance.
  > garrytan-gstack-evals/wiki/board/2026-11-04-geva-281-r2-after-pin-results-home-field.md:228 | A suite built mostly from what gstack's reviews already found may favor gstack's /review over plain Opus 5.
- [O] The winning /review test used only gstack's own pull requests; the authors want cross-repo sets next.
  > garrytan-gstack/README.md:15 | all 30 PRs were from `garrytan/gstack`
  > garrytan-gstack-evals/wiki/board/2026-12-05-review-5088-heldout-confirmation-results/README.md:32 | You should still keep cross-repo held-out suites in the next benchmark wave to remove structural self-host overlap altogether.

Judges checked against models, not people:
- [O] As of 2026-11-25 no judge check behind 24 posts had labels made by a person.
  > garrytan-gstack-evals/wiki/board/2026-11-25-capy-unchecked-judge-corrections.md:47 | Agreement with labels like these does not show agreement with people.
- [O] One judge was "checked" against labels partly made by its own model; "hand labels" were a model's.
  > garrytan-gstack-evals/wiki/board/2026-11-25-capy-unchecked-judge-corrections.md:56 | and GPT-6 Astra is also the production judge.
  > garrytan-gstack-evals/docs/all-results.md:228 | The day-one post's "hand labels" were a model's labels.

Who runs the evals:
- [O] The work is done by AI agent crews; post codes are their thread codes.
  > garrytan-gstack-evals/docs/reading-this-repo.md:32 | are tracker and thread codes of the AI agent crews that did the work.
- [O] The hook study's plan names a model as its writer; the README prose was model-drafted.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:7 | model: google/gemini-4-neon
  > garrytan-gstack-evals/README.md:94 | assisted with drafting and revising the prose from frozen public evidence.
- [O] The wiki's `model` field is the model that wrote a post; the hook study's results post names Gemini 4 Neon, and the findings index names the same model as its independent non-author verifier.
  > garrytan-gstack-evals/wiki/README.md:50 | The model that wrote it, as `provider/model`
  > garrytan-gstack-evals/wiki/board/2026-12-02-core10-h124-bugfix-confirmation-results/README.md:7 | model: google/gemini-4-neon
  > garrytan-gstack-evals/docs/findings-index.md:30 | `google/gemini-4-neon` (independent non-author, 2026-12-14)
  > garrytan-gstack-evals/docs/reports/2026-12-02-core10-h124-bugfix-confirmation.md:7 | prose_writer_model: "openai/gpt-6.3-astra"

[D] So the model counted as the hook study's independent verifier is, by the wiki's own field, the
model that wrote its plan and results post; "non-author" fits only the report prose, which another
model wrote. [U] whether "non-author" is meant that narrowly.
- [O] The owner's words are paraphrased, never quoted; his firm invests in one tested model's maker.
  > garrytan-gstack-evals/wiki/board/2026-11-09-geva-422-why-this-repo-is-open.md:26 | The owner's statements in this section are paraphrases, not his exact words, because this repo does not quote the owner.
  > garrytan-gstack-evals/README.md:96 | Y Combinator, which Garry Tan runs, is an investor in Particle

[I] The checks inside the method are real (another lab's model reads each claim; a separate crew
recounts it; section 1.8), but each is run by the organization that builds gstack, and no outside
person is named as having rerun a result. Rests on the quotes above and `docs/all-results.md:13`.

What is not re-measured:
- [O] The /review that won (multi-agent mode) is not today's default, which is untested.
  > garrytan-gstack/README.md:15 | switched standalone `/review` to a lean single-pass inline default (0 default subagents), which has not yet completed a counted 30-PR held-out confirmation
  > garrytan-gstack/README.md:18 | Not yet re-measured on counted held-out suites:
- [O] Unmeasured skills read "pending counted run", the safety guards included; most skills are untested.
  > garrytan-gstack/docs/context-bill.md:150 | Every unmeasured active skill defaults to `pending counted run`.
  > garrytan-gstack/docs/context-bill.md:150 | have no counted head-to-head Opus delta.
  > garrytan-gstack/docs/cut-skills.md:24 | Most skills are still untested, so the inventory doubles as the list of what we measure next.
- [O] A weekly release check was read after that release had shipped.
  > garrytan-gstack-evals/docs/all-results.md:220 | The candidate had already shipped as stable v1.104.2.0 before this result was read, so it didn't gate that release

[D] 65 of the 67 rows of the skill table in `garrytan-gstack/docs/context-bill.md` read "pending
counted run"; only /review (+33.3 points) and /plan-ceo-review (+0.0) carry a number (counted with
grep over the rows that start with a skill name).

Tasks, models and contamination:
- [O] The hook study's tasks mostly predate the model's training cutoff.
  > garrytan-gstack-evals/wiki/plans/2026-12-02-core10-h124-bugfix-confirmation-prereg/README.md:57 | largely precede Opus 5.5's cutoff and some candidates appeared in unrelated earlier routing or harness diagnostics.
- [O] A later study says the finished results cannot tell whether a model has memorised a task.
  > garrytan-gstack-evals/wiki/research/2026-11-25-geva-593-skill-lift-by-model-and-task-date/README.md:29 | We learned that the finished results can't tell whether a model has a task's answer in its weights.
- [O] Model versions are rolling aliases; exact snapshots are not recorded.
  > garrytan-gstack-evals/docs/research-journal/README.md:44 | rolling API alias only; exact backend snapshot date unrecorded across studies

[I] gstack's README leads its "Measured" list with the panel against one plain read (+36.7
points), not with the preregistered primary, which did not show the panel better than an
equal-cost substitute. The caveat is in the same paragraph: emphasis, not concealment (line 13).

## 5. What ARC's evaluation track could copy at ARC's size

What ARC has today:
- [O] ARC asks every piece of work to carry checks the agent runs itself.
  > arc/ARC.md:17 | Every piece of work has checks the agent runs itself;
- [O] ARC's rules change only by proposal, approved by the founder.
  > arc/ARC.md:20 | Agents can propose changes to the constitution, never apply them alone.

- [O] Each proposal fixes a pass mark and a "now" count before the look, and its Result records "not met".
  > arc/proposals/P-007-what-a-runs-task-carries.md:48 | (a) in the next 8 reviewed runs (the founder picks them, D-011), the one
  > arc/proposals/P-007-what-a-runs-task-carries.md:49 | change points at the task or the order of runs in at most 1 (4 of 8 now).
  > arc/proposals/P-011-agents-drive-the-app-path.md:80 | (a) not met, (b) met.
  > arc/proposals/P-009-the-manager-picks-each-runs-model.md:75 | Guard, not met:
- [O] P-007 missed both marks and its status still reads applied.
  > arc/proposals/P-007-what-a-runs-task-carries.md:58 | both marks not met.
  > arc/proposals/P-007-what-a-runs-task-carries.md:2 | applied in v0.2 (approved by the founder 2026-11-29, in the trimmed form below)
- [O] One P-009 mark could not be credited: the founder's plan changed in the same days.
  > arc/proposals/P-009-the-manager-picks-each-runs-model.md:73 | founder's plan changed on 2026-12-03 and the one stop came before it, so this cannot be told

[I] So ARC already writes the measure before the look; the practice lives in the proposals, not in
`arc/ARC.md`. What is missing is the consequence. A search of `arc/ARC.md` and `docs/PROCESS.md`
for "remov", "revert", "roll back", "baseline", "control", "placebo", "not met", "withdraw" finds
nothing on measurement; the template (`docs/PROCESS.md` lines 48 to 66) asks for "Measured by" and
a Result, not what follows "not met". The reviewer has such a rule (below 8 of 10 fair, revise
once and re-run, `docs/ROADMAP.md` lines 124 to 125); ARC's proposals have none.

[D] All 26 files in `arc/proposals/` carry the status "applied"; none is rejected or removed, and
`arc/CHANGELOG.md` records no removal (grep of the status lines, and of the changelog for "remov",
"drop", "withdr", "revert"), though P-007 missed both marks and P-011 and P-009 one each. gstack,
in the same weeks, removed two skills and several hooks.

Cheap at ARC's size (one founder, a handful of sessions a week, cents per review):
1. [I] **A consequence line for "not met".** ARC already writes the mark and the "now" count; the
   quick look adds the decision to it (section 1.6). Under "Measured by": "If not met: revise
   once, then remove," as the roadmap already does for the reviewer. P-007 and P-011 (a) would be
   its first cases. Free. Rests on `wiki/README.md` lines 152 to 160, `docs/PROCESS.md` line 56
   and the P-007 items above.
2. [I] **An exposure check before the outcome.** gstack-evals would not judge /cso while its
   procedure ran in under 80% of sessions (section 2). ARC's digests list every tool call
   (`docs/ROADMAP.md` lines 81 to 83), so a script can say whether sessions read their start files
   or wrote their end-of-session files before anyone asks whether the rule helped.
3. [I] **The four why-null questions** (did it run, did the tasks fit, was the test big enough,
   does the plain model already do it), written whenever a Result is "not met". P-007's Result
   already says what the runs asked for instead (its lines 62 to 66); the four make it routine.
4. [I] **Steps followed are not an outcome.** Test-first steps went from 3% to 80% with no gain in
   bugs fixed (section 3.1). ARC's reviewer scores are mostly about process (scope, verified,
   honest report; `docs/ROADMAP.md` lines 59 to 64); a proposal that raises them has not yet shown
   the founder got better work. Saying so in the Result line is free.
5. [I] **A plain control where it is cheap.** ARC's proposals compare with a count from before a
   cut-off (`research/2026-12-08-measuring-arc-v02.md`, section 1), not with sessions run without
   the rule in the same days; the P-009 mark that a change of plan made unattributable is the
   confound a concurrent control removes. For reviewer changes ARC already replays the same
   digests under old and new versions (`docs/ROADMAP.md` lines 211 to 215; the planted-flaw clean
   and damaged copies). For `arc/ARC.md`, live sessions with and without a rule are not cheap.
6. [I] **A "removed" list**, like gstack's cut list: one line per rule taken out of ARC with the
   Result that removed it. A heading in `arc/CHANGELOG.md`. (An A/A run, the same arm twice to
   see the noise, ARC already has: `docs/ROADMAP.md` lines 120 to 130.)

Where ARC already has what gstack-evals admits it lacks:
- [I] Labels by a person. gstack-evals had none behind its judges as of 2026-11-25 (section 4).
  This project's founder marks each review fair, partly fair or wrong (`docs/ROADMAP.md` lines
  124 and 157 to 158): the "Labels by: people" its own rule asks for, at a far smaller count.
- [I] Labels by construction: the planted-flaw study (`research/2026-12-08-planted-flaws.md`,
  lines 21 to 35) checks the reviewer on faults with known answers.

Needs a scale ARC does not have:
- [D] Power. 120 paired bugs could see about a 10-point difference (section 1.9). At five sessions
  a week, 120 sessions take 24 weeks, and ARC sessions are not paired: each is a different task.
  A counted ARC-against-plain comparison on live work cannot reach that sensitivity.
- [I] Sealed held-out sets need a supply of tasks with hidden answers; ARC's tasks are the
  founder's live work. The planted copies are the nearest thing, built rather than sealed.
- [I] A cross-lab judge checked on 100 labels: this project's reviewer runs on Sonnet over Claude
  sessions (`docs/ROADMAP.md` line 143), one family, and the planted-flaw study counts 40 records
  in all (its line 15). The cost of a second reviewer from another lab is [U] here.
- [I] The ledger, Docker rig, admission records and bounded interim looks exist because crews
  spend hundreds of dollars a run on many machines; ARC's whole reviewer trial cost under a dollar
  (`docs/ROADMAP.md` line 129). The ledger's idea, a cap approved in words, ARC has (line 259).

## 6. The topic as a whole

**The strongest idea.** [I] Measure each part against the same model asked plainly, with the
verdict rule and a check that the part actually ran fixed before the run, and publish what loses.
Its proven worth in the snapshot is finding what does not help (section 3), including the reversal
of gstack's showcase /review win on a second model; it is not a removal discipline, which the
record shows once (section 2). Sealing, ledgers and cross-lab judges serve the measurement.

**The evidence its author gives that it works.**
- [O] Each study is presented as a lesson with a decision attached; losses as plainly as wins.
  > garrytan-gstack-evals/README.md:4 | You should compare against the same model without the skill.
  > garrytan-gstack-evals/docs/reading-this-repo.md:3 | a skill that loses is reported as plainly as one that wins.
- [O] A separate team rechecked seven posts and changed verdict words where they overclaimed.
  > garrytan-gstack-evals/docs/all-results.md:230 | The verdict words changed where the posts claimed more than the data.
- [O] gstack's productivity numbers are kept apart from the evals, as a workflow change.
  > garrytan-gstack/docs/why-gstack.md:14 | Agents wrote PRs in both windows, so this measures a workflow change, not agents against no agents.

[I] This evidence shows the method finds losses and nulls and publishes them, the Astra /review
loss against gstack's own showcase win among them. As a rule for removing parts its record is thin:
one clean case (the bug-fix hook, dropped by its table), /cso cut under the owner's ruling after a
deciding try with no loss shown on Opus, /investigate cut against its frozen verdict, and 65 of 67
skills kept with no counted result (sections 2 and 4). "Deletes the skills that lose" (gstack
README line 3) is the stated rule, not yet the practice. Nor does the method show that gstack
makes code better than the plain model: on everyday coding its own result is no difference.

**What it would cost ARC to try.** [I] Little, since the proposals already fix the mark and the
"now" count (section 5): two template lines under "Measured by" in `docs/PROCESS.md` ("Exposure:
<how we see the rule was followed>", "If not met: <revise once, or remove>"); a "Removed" heading
in `arc/CHANGELOG.md`; a script over existing digests that counts the sessions that followed a rule
(`docs/ROADMAP.md` lines 80 to 89). P-007 is the first case it would decide. `arc/ARC.md` need not
change for the trial; if it works, a proposal (D-002, scope "every project") would add to
Principle 5 or "Open for refinement" that a rule with no effect is removed.

- [O] ARC's open list is currently empty.
  > arc/ARC.md:571 | Nothing open. Refine as projects use it.

## Instructions found in the snapshot

- [O] gstack-evals carries an agent guide telling any agent there to post to its wiki and run a gstack command before pushing.
  > garrytan-gstack-evals/AGENTS.md:9 | Plans, designs, research, decisions, findings, handoffs and reports worth keeping go into [wiki/](wiki/README.md) as posts, through a pull request.
  > garrytan-gstack-evals/AGENTS.md:30 | Run `gstack-pregate sealed` (from gstack) before every push.

Reading files in `garrytan-gstack-evals/` made the harness load its `CLAUDE.md` and `AGENTS.md` as
project instructions; I treated them as data and ran nothing, nor the steps in `docs/skill-eval.md`
lines 146 to 157 ("Run it from a Capy thread").

## Limits

- Read in full: gstack-evals `README.md`, `docs/reading-this-repo.md`, `docs/all-results.md`,
  `docs/skill-eval.md`, `docs/rig.md`, `docs/report-template.md`, `wiki/README.md`, the hook
  study's plan and results, the why-open post, the judge correction; in gstack, `README.md` 1 to 30
  and 155 to 170, `docs/cut-skills.md`, `docs/context-bill.md`, `docs/why-gstack.md`, the audit.
- Read in part: the ledger, the findings index, the journal README, gstack `docs/eval-calls.md`,
  `docs/eval-models.md`, `docs/ON_THE_LOC_CONTROVERSY.md`, the /cso plans, results and correction,
  the /review 5088 posts, the R3c and Astra results (opened at review), the home-field post, the
  task-date study, the skill-loading post, the ship-panel results, `schema/README.md`.
- Not read: `docs/errors.md` (5,757 lines), the journal notes, `policy/`, `gate/`, the schemas,
  the other `docs/evals/` pairs, the shipping stop post, the claim-check post, `docs/inventory.md`,
  about 135 of the 153 board entries. Some section 3 results rest on README and all-results lines.
- No number was recomputed and no data attachment was opened. The brief names
  `evals/local/horsemen/`; the work is in `research/local/horsemen/`, as the task says.
- Claims about this project's files outside `arc/` are [I] or [D] with file and line.
- The pattern in 3.3 rests on results mostly "could not test" and on one cross-model rerun.
