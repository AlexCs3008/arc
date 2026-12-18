# q07: removing harness structure after a model upgrade

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`
Date 2026-12-18. Query: "bitter lesson" agent scaffolding removed after model upgrade simpler harness performed better.
Written by a Sonnet agent, not reviewed.

## Answer
- Yes, documented, and the model maker says it itself: Anthropic's own posts tell builders to test every piece of structure against each new model and drop what no longer helps.
- Best figures: Anthropic's long-running-app harness lost its sprint structure and per-sprint evaluator on a newer model; a Microsoft-led preprint (one bash tool, ~200 words) beat first-party harnesses on frontier models. Both are the authors' own numbers.
- Same sources show the reverse: on weaker models the heavy first-party harness still wins. Removal depends on the model you run.
- Rule of thumb that recurs: every piece encodes an assumption about what the model cannot do; name the assumption, remove one piece at a time, measure.
- What stays: boundaries on what the agent may touch (sandbox, permissions, approval, budgets), hooks for audit, and knowledge about your own tools, data and environment. What goes: prescribed workflows, forced review stages, forced sub-agents, reminders, "be careful" boosters.

## What the sources say
- [O] Anthropic: harness assumptions go stale as the model improves.
  > q07/harnessing.txt:3 | agent harnesses encode assumptions about what Claude can’t do on its own, but those assumptions grow stale as Claude gets more capable.
- [O] Anthropic gives a first-hand removal: context resets built for one model became dead weight on the next.
  > q07/harnessing.txt:64 | With Opus 4.5, the behavior was gone. The context resets we built to compensate had become dead weight in the agent harness.
- [O] Same team, long-running app builder: the sprint decomposition was removed after a new model, one component at a time after a failed radical cut.
  > q07/anthropic_longrun.txt:86 | I cut the harness back radically and tried a few creative new ideas, but I wasn't able to replicate the performance of the original.
  > q07/anthropic_longrun.txt:85 | every component in a harness encodes an assumption about what the model can't do on its own, and those assumptions are worth stress testing
- [O] The evaluator (a checking stage) was not simply deleted: it stayed useful for work at the edge of the model's ability and became overhead inside it.
  > q07/anthropic_longrun.txt:92 | The practical implication is that the evaluator is not a fixed yes-or-no decision. It is worth the cost when the task sits beyond what the current model does reliably solo.
- [O] Anthropic advises letting the model orchestrate and manage its own context rather than the harness doing it; the author reports a benchmark gain (45.3% to 61.6%) from letting the model filter its own tool output.
  > q07/harnessing.txt:16 | giving Opus 4.6 the ability to filter its own tool outputs brought accuracy from 45.3% to 61.6%.
- [O] The author reports that the same compaction setup gave flat results on an older model and large gains on newer ones, i.e. the value of model-side memory handling is model dependent.
  > q07/harnessing.txt:24 | On BrowseComp, for example, an agentic search task, Sonnet 4.5 stayed flat at 43% regardless of the compaction budget we gave it.
- [O] Anthropic keeps boundaries as harness work: dedicated tools for actions needing a security boundary, chosen by reversibility, and re-evaluated over time.
  > q07/harnessing.txt:58 | Actions that require a security boundary are natural candidates for dedicated tools. Reversibility is often a good criterion
- [O] InfoQ, reporting an Anthropic post (not read directly): cost figures on a toy support-desk benchmark for removed structure; the harness cut ~80% of Claude Code's system prompt for the newest models with no measurable loss on coding evals.
  > q07/infoq.txt:40 | a verification ritual that made Opus 5.5 look an order up again after any refund or escalation raised cost about 23% with no performance gain.
  > q07/infoq.txt:44 | Claude Code removed over 80% of its system prompt, including many fixed rules, with no measurable loss on coding evaluations
- [O] Same report: the anti-patterns in that benchmark were planted by Anthropic, so the numbers are illustrative.
  > q07/infoq.txt:48 | after the company planted eight anti-patterns one at a time in the toy support-desk harness and ran the matching audit on each.
- [O] Same report, a counter-case: giving the agent too small a visible budget hurt.
  > q07/infoq.txt:45 | a 6,000-token budget for a 12-ticket shift, shown as a countdown, resolved only 41% of late-shift tickets, versus 100% with a 40,000-token budget.
- [O] Freehand preprint (Microsoft-led): the authors report beating Codex, Claude Code and Gemini CLI in 11 of 11 settings; abstract says 45% lower cost (secondary pieces say 49%).
  > q07/freehand.txt:15 | It outscores the first-party harness of every model (Codex, Claude Code, and Gemini CLI) in all 11 settings, by 5.1 points on average at 45% lower cost
- [O] The same authors report the reversal on lower-tier models, with Claude Code ahead of Freehand on Sonnet 5.5 (41.6% vs 34.9%).
  > q07/freehand_readme.txt:111 | 28.9% vs. 23.8%). Freehand is built for frontier models; with a smaller model, that model's first-party harness may serve you better.
- [O] Freehand drops safety fences: it ships with none, so the fence is left to the user.
  > q07/freehand_readme.txt:13 | > Alpha. **Freehand has no sandbox:** the model's commands run with your permissions and nothing asks first.
- [O] A practitioner essay draws the line between crutches and guardrails, with a test.
  > q07/hackernoon.txt:40 | if the model got twice as capable tomorrow, would this still protect something real? If yes, it is a guardrail.
  > q07/hackernoon.txt:38 | Guardrails bound what the agent is allowed to touch, regardless of how smart it gets. Sandbox boundaries. Permission scopes.
- [O] Same essay on method: one change at a time, measured on the model actually used, per model if a lead and workers differ.
  > q07/hackernoon.txt:43 | Then change one thing at a time and measure on the model you actually run.
- [O] Blog (vendor) on a model-release routine: tag traces with harness and model version, switch off one component at a time, rerun evals.
  > q07/arize.txt:73 | When a new model ships, turn off each harness component one at a time and rerun your evals.
- [O] Same blog: what survives is tied to your tools, data and environment; context management resisted being trained into a model.
  > q07/arize.txt:62 | As noted already, some types of knowledge don’t seem to transfer well from distillation.
  > q07/arize.txt:27 | That leaves your harness holding the things that make your application unique: your tools, your data, your users, and your environment.
- [O] Same blog: automatic harness evolution overfit to its tuning tasks; new models also add new harness pieces (e.g. a reminder when a long run goes quiet).
  > q07/arize.txt:66 | the unconstrained version scored highest of any variant on the tasks it evolved against, and landed within a point of the original, unevolved harness
  > q07/arize.txt:63 | Anthropic added new harness pieces: a system prompt paragraph that keeps unattended agents from stopping early
- [O] Counter-evidence that structure can beat the model: the opposite headline, harness-only change moved a coding agent from rank 30 to top 5 (vendor essay, secondhand).
  > q07/devto.txt:31 | LangChain took a coding agent from rank 30 to the top 5 on Terminal-Bench without changing the model
- [O] Rule of thumb in a vendor essay: if you cannot name what a piece patches, it is probably cargo.
  > q07/devto.txt:87 | If you can't name what each piece of your scaffolding is for — which specific model weakness it patches — that piece is probably cargo.

## What it would change in ARC, if anything
- Scope: every project. ARC has no written rule to re-test its structure when the model changes. Candidate: tag each ARC rule with the failure it prevents and the model it was seen on, and re-run the trial (the one that already found two lines changed nothing) at each model release, one rule at a time. [I] from the one-at-a-time method in q07/hackernoon.txt:43 and q07/anthropic_longrun.txt:85.
- Scope: every project. Sort rules into "crutch" (workflow, modes, stop-and-report as habit, reminders, forced reviews) and "guardrail" (permissions, checks, scripts/check.sh, irreversible-action approval, never-edited versions). Only the first sort is a deletion candidate. [I]
- Scope: a project's own choice. Memory of facts the model cannot know (decisions, field evidence, decision log) matches "your tools, data, users, environment" in q07/arize.txt:43; the sources do not test file-based memory itself. [I]
- Role agents and charters: sources suggest forced sub-agents and review stages are costly when the model could do it alone (q07/infoq.txt:44-area claims), but no source tests charters or role splits. [U]
- Do not delete on faith: Anthropic's own first radical cut failed (q07/anthropic_longrun.txt:86).

## How good the evidence is
- Strongest: two Anthropic first-party engineering posts (Martin; Rajasekaran). Operating accounts, but their figures are the authors' own, on Anthropic products, and Anthropic sells the model whose structure it advises removing.
- Freehand: preprint, authors' own benchmarks, not independently reproduced; cost figure differs between abstract (45%) and secondary pieces (49%). Marketing risk moderate; the authors themselves report the weaker-model reversal.
- InfoQ numbers come from a toy benchmark with planted anti-patterns; I could not open the Anthropic original. The "80%" figure rests on secondary reports; one search hit disputed it (~70%) and noted no published diff or eval set. Not verified here.
- HackerNoon, Arize, DEV essays: commentary by people who sell or build harness tooling; no measurements of their own.
- Dates: all Sept to Dec 2026; models named are very new, so older evidence is thin.

## Not found
- An independent third-party replication of any removal result.
- A case of removing a written constitution, modes or rituals (as ARC has them); sources are about loops, tools, prompts, sub-agents.
- Before and after figures on a human-in-the-loop process structure.
- The Anthropic "Unhobbling" post itself (404 at guessed addresses); The New Stack and O'Reilly pages were behind bot walls.

## Limits
Read in full: harnessing.txt, anthropic_longrun.txt (key sections), arize.txt, hackernoon.txt, infoq.txt, freehand abstract and README. The Freehand paper body was not read. Search snippets were used only to find leads. About 8 sources, one searcher.
