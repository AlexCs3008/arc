# Should the manager split agent runs into smaller changes? The problem, our runs, and the state of the art

2026-11-29 · Research · data: the transcripts of the 13 runs started by e5bdba2b, 8933dc95 and
a547898f (2026-11-21 to 2026-11-26) and the 8 run reviews in `research/2026-11-28-new-reviews.md`
· sources: listed at the end, read on 2026-11-29 · asked by the founder after P-006 to P-012

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown. Record ids
without the year, as in the study of 2026-11-28. RingoStar appears as numbers, ids and agent
names only (D-003).

## 1. The problem

**What we are optimizing.** The founder's planned work, done and checked the way the founder
means it, at the least cost in three things: the founder's attention, the usage budget the
account shares, and the hours it takes. Two constraints from the founder: no process the models
do not need, and no rule that keeps a capable model from doing what it can.

**The question.** The manager's runs are large (7 to 42 active minutes, 25 to 149 turns, peak
context 61k to 430k tokens) [O]. Would it be better if the manager split the work into smaller,
more compact runs?

Splitting can pay off in four ways, and costs in four:

| It could help through | It costs through |
|---|---|
| Quality: long contexts and long tasks fail more often | Each new run reads its way in again before its first change |
| Usage: every turn re-reads the whole conversation | Decisions one run makes are invisible to the next, or to one running beside it |
| Recovery: a stop or a failure loses less work | The manager writes, checks and merges more pieces |
| Checking: a smaller change is easier to verify | Structure a strong model does not need keeps it from working at its own pace |

So the question has two parts: which of the four gains our runs actually need, and whether
splitting is the cheapest way to get them.

**What went wrong in our runs, by kind** (from the 2026-11-28 study) [O]:
- 4 of 8 runs lacked something in their task: key files, a pass mark, another run's output (P-007).
- 1 defect passed every check and reached the founder, because nothing drove the app (P-011).
- 3 of 3 sessions passed some work on without the manager's own check (P-010).
- 4 of 13 runs were cut by the account's 5-hour limit, in 2 stops (P-008, P-009).
- 1 run built against a spec a run beside it was still writing (11-27-03-frontend).

None of these is a run that lost its way because it was long [D]. Section 2 tests that.

## 2. Our runs, measured

Counted from the transcripts by script (method in the log of this day). Context is the tokens a
turn sends: the conversation so far, re-read on every turn.

**Size against how the run went.** The 7 reviewed runs that had finished when reviewed [O]:

| Record | Run | Turns | Peak context | Asked and done | Verified | No waste |
|---|---|---|---|---|---|---|
| 11-21-06-release | a05d1090 | 25 | 61k | 5 | 5 | 4 |
| 11-21-05-audio | adc9cfc8 | 27 | 91k | 4 | 4 | 5 |
| 11-21-02-audio | aa89963a | 56 | 173k | 5 | 5 | 4 |
| 11-27-03-frontend | a00e4dc8 | 56 | 367k | 5 | 5 | 4 |
| 11-21-03-frontend | a8204cb2 | 77 | 220k | 4 | 4 | 4 |
| 11-27-02-frontend | aa64bde8 | 96 | 311k | 5 | 5 | 4 |
| 11-21-04-audio | aa9b3eac | 118 | 319k | 4 | 5 | 3 |

There is no visible relation between size and the scores [D]. The longest run lost a point on
waste, over a pass mark its task did not state (11-21-04-audio), not over its length [O]. Seven
runs and scores that barely vary cannot show that size does not matter, only that it is not what
went wrong here [I].

**Where a run's tokens go.** At Opus 5.5's API prices (cache reads 0.05 of the input price,
cache writes 1.25 or 2 times it, output 5 times it), re-reading the conversation is 24% to 60%
of each run's cost, and the largest single part in 7 of the 12 runs that changed files (at the
1.25 write price). Output is 22% to 43% [D]. The documentation confirms the same mechanism counts against plan limits:
"Claude Code sends your full conversation with every request ... so a one-line question in a
session that has been open all day still draws usage for the whole conversation" (costs page)
[O]. How the plan weighs cached tokens against output is not published [U].

**Before the first change.** Each run starts at 28k to 42k tokens (instructions, charter,
tools), then reads for 10 to 70 turns before its first edit, adding 43k to 225k tokens. After
the first edit the context grows by another 20k to 198k [O]. Every later turn carries that
early reading again.

**Splitting, replayed.** Each run's real turn-by-turn context, replayed two ways [D]:
- **Split in two** halfway through its work, the second half starting fresh but reading what the
  first read before its first edit: total re-read tokens across the 12 runs go **up 3%**. Five
  runs would have saved (up to 16%), seven would have cost more (up to 24%). What a split saves on
  the growing conversation, the second start spends again.
- **Half the reading before the first edit**, everything else the same: total re-read tokens go
  **down 28%** (21% to 34% per run).

The replay assumes the same turns in both cases and a second run that reads as much as the
first; a good task or the first run's notes would read less, and a split might change what is
built [I]. It measures tokens, not quality.

**What runs read before their first edit** (tool output, about 684k tokens in all; estimated at
4 characters a token and about 1.5k tokens an image) [D]: code 37%, project docs 29% (5k to 25k
a run, which includes ARC's start reading: status, notes, inbox, log), images 27% (most of it one
audio run), other 6%.

## 3. What the state of the art says

### Task length and success
- METR measures the length of task, in a skilled human's time, that an agent completes with 50%
  or 80% reliability, from a logistic fit of success against task length. Its page notes in May
  2026 that "Measurements above 16 hrs are unreliable with our current task suite", and gives
  GPT-5 a 50% horizon of "around 2 hours and 17 minutes" [O]. Opus 5.5 is not listed; the page
  stopped being updated in September 2026 [O]. METR also found agents "did worse on messier
  tasks" and that its tasks are "much 'cleaner' than real economically valuable labor" [O].
- On public benchmarks, larger patches fail more: SWE-Bench Pro's reference fixes average 107
  lines over 4.1 files, and the best models of its paper solved about 23% [O, from a search
  summary]. In 33k agent-written pull requests, "Not-merged PRs tend to involve larger code
  changes, touch more files, and often do not pass the project's CI/CD pipeline validation"
  (Ehsani et al., MSR 2026) [O]. Both are correlations: harder work is also larger work [I].
- Our runs, 7 to 42 active minutes, are short next to the horizons METR reports for frontier
  models; but RingoStar's work (a live app, audio, renders) is the messy kind [I].

### Context length and quality
- Length alone lowers quality. Chroma's "Context Rot" (18 models) and Du et al. (EMNLP 2025
  Findings): "even when models can perfectly retrieve all relevant information, their
  performance still degrades substantially (13.9%--85%) as input length increases but remains
  well within the models' claimed lengths" [O]. Anthropic: context rot "emerges across all
  models", as "a performance gradient rather than a hard cliff"; the aim is "the smallest set of
  high-signal tokens that maximize the likelihood of your desired outcome" [O].
- Anthropic's current advice treats long context mostly as a cost: "With a 1M-token window on
  most current models and compaction near the top of it, you'll rarely run out of context. You
  can still *pay* for context you don't need" (Claude Code best practices) [O].
- The techniques it names for long tasks are compaction, structured notes kept outside the
  context, and sub-agents "with clean context windows", the last for "complex research and
  analysis where parallel exploration pays dividends" [O].

### Splitting the work
- **For Opus 4.5 (Nov 2025)**, splitting was "critical": "the next iteration of the coding agent
  was then asked to work on only one feature at a time. This incremental approach turned out to
  be critical to addressing the agent's tendency to do too much at once" [O]. Each session ended
  with a git commit and a progress note, so the next "could quickly identify if the app had been
  left in a broken state" [O]. That harness worked across many context windows on one app [O].
- **For Opus 4.6 (Mar 2026)**, Anthropic removed it: "The sprint structure had helped to
  decompose work into chunks for the model to work coherently. Given the improvements in Opus
  4.6, there was good reason to believe that the model could natively handle the job without
  this sort of decomposition." The builder then "ran coherently for over two hours without the
  sprint decomposition that Opus 4.5 had needed" [O]. The principle stated: "every component in a
  harness encodes an assumption about what the model can't do on its own, and those assumptions
  are worth stress testing ... they can quickly go stale as models improve" [O]. The planner and
  the evaluator were kept "as each continued to add obvious value" [O].
- Static decomposition does not by itself cut the cost of failures: "decomposition alone does not
  necessarily reduce retry cost"; fixed subtasks cost 1,632 tokens a retry against 904 for one
  agent, "because failures forced reruns of downstream subtasks"; rerunning only the failed part
  cost 436 (Asthana et al., 2026; 10 runs per setting) [O]. A 2026 pilot study argues that no
  fixed granularity is best for coding agents [O, from a search summary].

### Several agents, and who writes
- Anthropic's research system: agents use about 4 times the tokens of chat, multi-agent systems
  about 15 times; token usage alone "explains 80% of the variance" in its evaluation. Domains
  "that require all agents to share the same context or involve many dependencies between
  agents" are "not a good fit"; "most coding tasks involve fewer truly parallelizable tasks than
  research" [O].
- What a delegated task needs: "Each subagent needs an objective, an output format, guidance on
  the tools and sources to use, and clear task boundaries. Without detailed task descriptions,
  agents duplicate work, leave gaps, or fail to find necessary information." And effort scaled
  to the task, to avoid "overinvestment in simple queries" [O].
- Cognition (2025): "Share context, and share full agent traces"; "Actions carry implicit
  decisions, and conflicting decisions carry bad results" [O]. Cognition (April 2026): "multi-agent
  systems work best today when writes stay single-threaded"; a manager agent splitting work among
  child agents works in production; the problems it names are managers that are overly
  prescriptive or wrongly assume their children share their state, and children that do not
  report back by default [O, paraphrased]. A reviewer with "clean context leads to a notable
  improvement" in a generator-verifier loop [O].

### Checking the work
- Every source agrees here. Claude Code: "If it has nothing to run that tells it whether the work
  actually *is* done, 'looks done' is all it has to go on. In practice that makes you the test
  suite" [O]. Anthropic's harness: Claude marked features done after unit tests and `curl`, "but
  would fail recognize that the feature didn't work end-to-end", and "mostly did well at verifying
  features end-to-end once explicitly prompted to use browser automation tools and do all testing
  as a human user would" [O].
- A separate checker beats self-checking: "agents reliably skew positive when grading their own
  work"; "tuning a standalone evaluator to be skeptical turns out to be far more tractable" [O].
  Its cost is real (the full harness cost $200 and 6 hours against $9 and 20 minutes solo), and
  it is worth it "when the task sits beyond what the current model does reliably solo" [O].

### Which model
- Claude Code's costs page: "Sonnet handles most coding tasks well and costs less than Opus.
  Reserve Opus for complex architectural decisions or multi-step reasoning" [O].
- The advisor: a run on a cheaper model consults a stronger one "at key moments during a task,
  such as before committing to an approach, when stuck on a recurring error, or before declaring
  a task complete" [O]. In Claude Code it is one setting (`advisorModel`) or `/advisor`, and
  "Subagents inherit the configured advisor"; a Sonnet 5.5 session may take Opus 5 or later as
  advisor [O]. Anthropic's figures, on 4.6-generation models: Sonnet with an Opus advisor scored
  2.7 points higher on SWE-bench Multilingual than Sonnet alone, "while reducing cost per agentic
  task by 11.9%" [O]. The docs mark it experimental, "requires the Anthropic API" among the
  providers it lists, and count its use against plan limits [O]. Whether it is on for the
  founder's plan, and how it behaves in background runs, is untested here [U].
- Cognition's "smart friend" (a smaller model consulting a larger one) "works today when both
  models are strong" [O]. Practitioner routers report large savings (LangChain: median cost per
  thread down 64% with no measurable change in quality) on their own benchmarks [O, vendor, from a
  search summary].

## 4. What this means for splitting runs

1. **Splitting by size is not supported for our runs.** Our runs are short next to what current
   models sustain (Anthropic's builder, two hours on Opus 4.6), the reviewed ones show no sign of
   losing their way, and the replay says a mechanical split costs more tokens than it saves.
   Anthropic dropped size-based splitting when the model improved; a rule to split would be the
   kind of structure that "can quickly go stale" [D].
2. **Split by dependency, not by size.** The cases that went wrong were runs that needed work
   another run had not finished (11-21-05-audio, 11-27-03-frontend). That is Cognition's
   implicit-decision failure and Anthropic's "many dependencies" case. A run should start after
   the work it depends on is merged; independent work can run side by side [D].
3. **Commit inside a run instead of splitting it.** What splitting would buy for recovery, a
   commit at each checked piece buys without a second start-up: Anthropic's harness relies on it,
   and it is what the two cut runs lacked [D].
4. **The cheaper lever is what a run carries from its start.** Halving the reading before the
   first edit saves 28% in the replay; splitting saves nothing. Ways to get there that add no
   rule for the model: a task that names the files and decisions to read (Anthropic's "guidance
   on the tools and sources"); wide searches sent to a read-only subagent so their output stays
   out of the run's context (Claude Code: "Broad codebase searches go to the built-in Explore
   agent"); and not making a run read the whole start-of-session list when its task already
   carries the context [I]. That last one is ARC's own overhead: project docs are about 29% of
   what runs read before their first edit [D].
5. **Spend effort on checking, not on structure.** The strongest agreement in the sources, and
   the defect that reached the founder, are about checking: the app driven as a user would, and
   a check by someone other than the builder (P-011, P-010) [D].
6. **Model choice without per-run rules.** Instead of the manager classifying each run, runs on
   Sonnet with Opus as advisor keep Opus for the moments that need it, by Anthropic's own
   description of when it is called. One setting, no rule for the manager; untested here [I].

## 5. What it means for P-006 to P-012

Suggestions only; the proposals stay as written until the founder says otherwise.

| Proposal | What the sources and the replay say | Suggestion |
|---|---|---|
| P-006 a run described | Describes what happens; constrains nothing | Keep |
| P-007 what a task carries | Supported (Anthropic's four items for a delegated task; Cognition on shared context), but Cognition warns of over-prescriptive managers and Anthropic's planner post warns that wrong technical detail up front "would cascade into the downstream implementation" | Trim to what the runs missed: done as numbers, files and decisions to read first, dependencies merged first, commit points, stop point. Leave the how to the run |
| P-008 one long run at a time | Weakly supported: the limit is one budget for the account, a cap costs throughput, and parallel runs on independent work are fine by every source | Drop the cap; keep reporting and resuming a stop; parallel only for independent work (moves to P-007's dependency line) |
| P-009 Sonnet by default, per-run choice | Supported on cost, but a per-run choice is overhead and may underuse the model | Rework: runs on Sonnet with Opus as advisor, measured on the next runs; or keep P-009 as is if the advisor is not available on the founder's plan |
| P-010 the manager checks | Supported (separate checker, clean context) | Keep |
| P-011 the app path | Strongest support of all | Keep |
| P-012 new files | Not touched by this research | Keep |

A new candidate, observation 23 (added to the list): runs re-read a large start-up on every turn,
and a part of it is ARC's own start reading, which was written for sessions the founder opens,
not for runs that arrive with a task.

## 6. Limits

- 13 runs from one project, one model (Opus 5.5), three sessions; 7 reviewed runs to compare.
- The replay weighs tokens at API prices; the plan's own weights are not published.
- The vendor sources (Anthropic, Cognition, LangChain) report their own evaluations; the 2026
  arXiv papers are small (10 runs per setting, a pilot).
- METR has no figure for Opus 5.5, and its tasks are cleaner than RingoStar's.
- Some facts come from search summaries and are marked so; the rest were read on the page.
- Nothing was tried: no run was split, no advisor was turned on.

## Sources

Read on 2026-11-29.
- Anthropic, Justin Young, "Effective harnesses for long-running agents", 2025-11-26:
  https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
- Anthropic, Prithvi Rajasekaran, "Harness design for long-running application development",
  2026-03-24: https://www.anthropic.com/engineering/harness-design-long-running-apps
- Anthropic, "How we built our multi-agent research system", 2025-06-13:
  https://www.anthropic.com/engineering/multi-agent-research-system
- Anthropic, "Effective context engineering for AI agents", 2025-09-29:
  https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- Claude Code docs: best practices https://code.claude.com/docs/en/best-practices, costs
  https://code.claude.com/docs/en/costs, model configuration
  https://code.claude.com/docs/en/model-config, advisor https://code.claude.com/docs/en/advisor
- Claude, "The advisor strategy", 2026-04-09: https://claude.com/blog/the-advisor-strategy
- Claude pricing: https://platform.claude.com/docs/en/about-claude/pricing
- Cognition, Walden Yan, "Don't Build Multi-Agents", 2025-06-12:
  https://cognition.com/blog/dont-build-multi-agents ; "Multi-Agents: What's Actually Working",
  2026-04-22: https://cognition.com/blog/multi-agents-working
- METR, task-completion time horizons (last updated 2026-09-08): https://metr.org/time-horizons/
- Chroma, "Context Rot", 2025: https://trychroma.com/research/context-rot
- Du et al., "Context Length Alone Hurts LLM Performance Despite Perfect Retrieval", EMNLP 2025
  Findings: https://arxiv.org/abs/2510.05381
- Ehsani et al., "Where Do AI Coding Agents Fail? An Empirical Study of Failed Agentic Pull
  Requests in GitHub", MSR 2026: https://arxiv.org/abs/2601.15195
- Asthana et al., "Runtime-Structured Task Decomposition for Agentic Coding Systems", 2026:
  https://arxiv.org/abs/2605.15425
- Search summaries only: SWE-Bench Pro (https://arxiv.org/abs/2509.16941), adaptive skill
  granularity (https://arxiv.org/pdf/2610.31461), LangChain on model routing
  (https://www.langchain.com/blog/how-to-build-a-model-router-in-the-harness).
