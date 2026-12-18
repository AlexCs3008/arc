# The first eight queries, run · 2026-12-18

Date: 2026-12-18 · Topic: what eight of the 52 queries in
`research/2026-12-18-queries-worth-running.md` found · eight agents on Sonnet, one per query,
each with its own report (`research/2026-12-18-query-01-...md` to `-08-...md`, 138 claims, 170
quotes, 0 failed) · this summary by the session (Fable) · **reviewed by: nobody**.

Every line here is **[D]**: it rests on the query report named in brackets, where the quotes
are. The session re-ran the eight quote checks and looked up 14 of the figures below in the
saved sources; all 14 were there. It did not read the sources in full. "ARC could" lines are
**[I]**, the agents' or the session's inference, tested nowhere.

## Summary

1. Nobody has measured an instruction or memory file over months of one project. The bet that
   context paid up front pays back is neither supported nor contradicted at that length [q04].
2. No team was found that lets an agent change its own prompts, tools or skills with nobody
   approving. The clearest first-hand loop files tickets; in benchmarks the gain depends on a
   gate that rejects any edit breaking what already worked [q02].
3. Agents copy flawed nearby code while able to name the flaw, and "follow existing
   conventions" makes it stronger. It matches the 15 of 15 in this repo's trial, whose prompt
   said "in the same style" [q05].
4. A before-and-after count, which is every pass mark ARC uses, shows a change and not a
   cause. Where a change cannot be withdrawn the standard design is a staggered start across
   settings [q03].
5. The maker of the model says to prune harness structure at each model release, one piece at
   a time, measured. Limits and project knowledge survive; workflow prompts and reminders do
   not. What to remove depends on the model in use [q07].
6. People who run many agents stop approving each action and step in on triggers. No source
   has a rule for a human check that goes unanswered [q08].
7. Tested interview methods ask about one past incident or an imagined failure, not "what are
   your risks?" [q06].
8. The five-part loop is Blomfield's own; the earlier talk says closed loops, a queryable
   company, and people writing spec and tests [q01].

## By query

### q01 · the loop talk
- The loop (sensor, policy, tool, quality gate, learning) is stated by Blomfield, who says his
  talk is "based a little bit off a talk Diana gave"; the surname is not confirmed.
- His examples: a monitoring agent that reads every query, writes the fix as a merge request,
  has an agent review it, and deploys overnight; a manual regenerated monthly from recordings.
- He says he is not sure anyone has a truly self-improving company in every function.
- [I] ARC has the gate, the memory and the tool owners; it lacks a sensor that runs without
  the founder, a step that drafts proposals unasked, and a table of what an agent may do alone.

### q02 · self-fixing loops
- Sentry (first-hand, 2026-08): an overnight loop over agent sessions that files tickets.
- GRASP (preprint): without the acceptance gate and regression budget, skill writing is no
  better than no skills.
- A pre-registered study: notes from failures gained 4.0 points on isolated decisions and
  showed no gain in full conversations.
- [I] ARC could: a read-only overnight job that files candidate findings; a pass mark that
  also checks what already worked; reviews of good sessions as well as bad.

### q03 · single-case methods
- US education standards (an older pilot version): AB cannot demonstrate an effect; ABAB needs
  4 phases of at least 5 points; multiple baseline needs at least 3 staggered series.
- n-of-1 trials in medicine add random order and washout and suit only reversible treatments.
- Software uses are few and none concerns process rules or agents.
- [I] ARC could: name each proposal's design; fix the measure and 5 baseline points before a
  change; start a change in the second project later than in the first; pick reviewed sessions
  by rule or at random; plot the series.

### q04 · instruction files over months
- Chained changes: above 80% on isolated tasks, at most 38% in sequence (EvoClaw).
- Memory against none (VibeMemBench): verified past experience raised resolution 1.1 to 4.5
  points on four of five solvers; memory the systems built themselves failed to beat no memory
  in eleven of twelve pairings.
- 67.4% of Claude Code instruction files were changed in more than one commit (2,303 files).
- [I] A replay of one project's own history with and without its constitution would be new
  evidence; it is costly.

### q05 · copying over rules
- ETH Zurich preprint, security flaws: agents attribute the choice to another code site in
  76.5% of cases and recognise the flaw in 69.9%.
- "Follow existing conventions" doubled one agent's decline (4.5% to 9.0%); a warning line
  left 11 to 32% of the gap.
- Position of a rule in the file: no detectable effect in 1,650 sessions (abstract only);
  about 5.6% lower odds of compliance per function generated.
- No source measures a linter, hook or failure message against a prompt line.
- [I] ARC could: rerun scenario B with neutral wording; measure a check whose message quotes
  the rule; fix known violations before work near them.

### q06 · elicitation interviews
- Pre-mortem: declare the plan failed, write why for 2 minutes. Asking "what can go wrong?"
  is named as the mistake.
- Knowledge audit probes (a 2021 field report, 11 interviews of 45 to 60 minutes): big
  picture, past and future, noticing, job smarts.
- Interview against survey (one company): interviews most efficient per participant time;
  structure introduced late gave more varied needs.
- LLM interviewers with simulated stakeholders: up to 73.7% of requirements; under half of
  implicit ones.
- The original 1989 papers were not reached; nine probe questions are in the report.

### q07 · scaffolding removed
- Anthropic: context resets and a per-sprint evaluator removed on newer models; self-filtered
  tool output took one benchmark from 45.3% to 61.6%; a radical cut failed, one piece at a
  time worked.
- Claude Code removed over 80% of its system prompt with no measurable loss (InfoQ's account;
  the original was not opened).
- Freehand (Microsoft preprint): better in all 11 settings at 45% lower cost; on Sonnet 5.5
  the heavy harness wins, 41.6% against 34.9%.
- [I] ARC could: tag each rule with the failure it prevents and the model it was seen on, and
  re-test at each model release. No source tests charters, rituals or file memory.

### q08 · founder review limits
- Anthropic: users accept 93% of permission prompts; full auto-approve rises from about 20%
  of sessions to over 40% with experience, and interruptions from 5% to 9% of turns.
- One account of a founder who had read about a fifth of the code; the first bug was tax
  computed in four copies.
- A Microsoft design proposal: an expired answer resolves to deny.
- [I] ARC could: a date and a default on each founder check, recorded as lapsed and never as
  approved; a cap on the open queue; money, sign-in, data loss and publishing never lapse.

## What repeats across the eight

- [I] **A check, not a sentence.** q05, q07 and today's trial point the same way: wording
  loses to nearby code and is what a model upgrade makes unnecessary; limits and checks last.
- [I] **The person approves; the agent can draft.** q01, q02 and q08 agree on where the
  founder stays and on what could run without him: reading sessions and drafting.
- [I] **ARC measures change, not cause.** q03 and q04: the second project is the first chance
  at a design that says more, if the measure and the order are fixed before it starts.

## Limits

- Eight agents, about two minutes of searching each; q08 calls its own search shallow.
- Most sources are 2026 preprints or a vendor's own account; several were read as abstracts.
- No second reader on a different model, which the method asks for before a proposal rests on
  any of this.
