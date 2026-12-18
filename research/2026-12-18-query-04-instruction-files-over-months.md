# q04: instruction and memory files across many sessions

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18. Query: `AGENTS.md OR CLAUDE.md effect on task success cost longitudinal multi-session study`.
Written by a Sonnet agent, not reviewed.

## Answer
- Nothing found that measures an instruction or memory file's effect over months of one project (consistency, rework, cost per change, file drift together).
- Closest on the file itself: mining studies of how files change (they say nothing about results).
- Closest on long horizons: benchmarks of chained changes (SWE-EVO, EvoClaw) show a big drop from single tasks, but test no instruction file.
- Closest on memory: VibeMemBench (memory off vs on, small gains) and Anthropic's progress-file post (a practice, no numbers).
- So the founder's bet is untested in public work; it is neither supported nor contradicted at project scale.

## What the sources say
- [O] Chained, dependency-linked changes are much harder than isolated ones. EvoClaw: frontier models over 80% on isolated tasks, at most 38% in continuous settings (author reports; 12 models).
  > q04/evoclaw.txt:205 | 80% on isolated tasks to at most 38% in continuous settings, exposing agents’ profound struggle with long-term maintenance and error propagation.
- [O] EvoClaw names the mechanism: regressions and accumulating technical debt.
  > q04/evoclaw.txt:1632 | they fail to prevent regressions, causing a snowball effect of accumulating technical debt.
- [O] SWE-EVO (48 tasks, 7 Python repos): the best system resolves about 21%, against much higher on single-issue SWE-bench; stronger models fail mostly on instruction following.
  > q04/swe-evo.txt:114 | comprises 48 tasks requiring multi-step modifications spanning an average of 21 files
  > q04/swe-evo.txt:239 | stronger models primarily fail on instruction following
- [O] Code slop study (42 SWE-EVO tasks, 2,268 runs): task success stays 70-76% while code volume and complexity differ a lot by policy; a final cleanup pass barely helps; a monitor-triggered cleanup cut slop most at about 25% less cost than periodic cleanup.
  > q04/code-slop.txt:30 | A single final cleanup pass barely reduces slop.
  > q04/code-slop.txt:30 | a monitor-triggered policy gives the largest reduction on all three slop metrics
- [O] VibeMemBench (111 targets, 90 repos): handing agents verified past experience raised resolution 1.1 to 4.5 points on four of five solvers and cut steps on all five; but when four existing memory systems built their own memory from history, 11 of 12 pairings did not beat memory off.
  > q04/vibemem.txt:42 | Direct injection raises observed task resolution on four of them by 1.1 to 4.5 percentage points while lowering agent steps on all five.
  > q04/vibemem.txt:42 | eleven of twelve solver and system pairings fail to exceed the matched memory-off baseline
- [O] MemTrace (a provenance-aware memory system for long tasks) reports gains on three long-horizon benchmarks, against other memory baselines (author reports).
  > q04/memtrace.txt:40 | improving DeepSWE pass@1 by 21.2 points, SWE-EVO Resolved Rate by 4.4 points, and SWE-Milestone Score by 17.8 points under Codex CLI.
- [O] Anthropic describes the progress-file pattern: each session starts with no memory; a progress file plus git history lets a fresh session catch up. It reports failures it saw (doing too much, a later session declaring the job done). No measured comparison.
  > q04/anthropic-harness.txt:62 | accomplished with the claude-progress.txt file alongside the git history.
  > q04/anthropic-harness.txt:52 | a later agent instance would look around, see that progress had been made, and declare the job done.
- [O] Drift of the files themselves, from mining: most Claude Code files are changed in several commits; updates come in short bursts and mostly add text.
  > q04/agent-readmes.txt:794 | a majority of Claude Code context files (67.4%) are modified in multiple commits
  > q04/agent-readmes.txt:848 | evolution is driven mainly by small incremental additions rather than large-scale deletions or rewrites.
- [O] Mohsenimofidi et al. (466 projects) do a commit-level look at how AGENTS.md evolves, and say the effect on generated content is a thing worth studying, i.e. not yet done.
  > q04/mohsen.txt:88 | In particular, we see great potential in studying which structural or presentational modifications can positively affect the quality of the generated content.
- [I] Together: the cost the founder cares about (a degrading codebase over many changes) is real and measurable with milestone chains, but nobody has run "same chain, with and without a maintained instruction file". Rests on the lines above and absence of any such study in my searches.

## What it would change in ARC, if anything
- Nothing in ARC.md today; no result justifies a rule. Scope if acted on: every project.
- [I] An opening, not a rule: a ARC-owned measure could be a replay of one project's own chain of past changes (as EvoClaw does from git history) with and without the constitution. That would be new evidence. Cost is high; left to the founder.
- [I] Cheap signals that match what the studies track: regressions per change, code volume per change (slop), and file growth (files only grow, see the standards report). These can be read off RingoStar's history without a new experiment.
- [I] The progress-file pattern is already what ARC's STATUS and log do; the post supports the shape, not the effect size.

## How good the evidence is
- Benchmarks are first-hand, on open-source Python mostly, from 2025-12 to 2026-12; preprints, not all peer reviewed. Numbers are the authors' own. I read abstracts and key passages, not full methods.
- EvoClaw and SWE-EVO test agents with no instruction file as the variable; their gap shows difficulty, not a remedy.
- VibeMemBench is the only one isolating memory vs none on executable tests; its gain is small and system-built memory mostly failed.
- Mining studies (Agent READMEs, Mohsenimofidi) are descriptive: they show maintenance, not benefit.
- MemTrace and Anthropic's post come from system builders; treat gains as promotional until replicated.

## Not found
- Any study of an instruction file's effect across months, rework rate, or cost per change.
- A study of drift (stale or contradictory content) linked to downstream results over time. The stale-file result in the standards report is a one-shot test.
- Studies of a hand-kept notes/progress file with numbers (only the Anthropic post, no numbers). SWE-Bench-CL and MemoryCode are named by a survey; I did not open them.
- Anything on a human-run, one-founder multi-role project.

## Limits
- Search was a handful of queries; I did not open every paper in full or check the SWE-EVO v1 versus v4 number differences (21% is the figure in the v4 text read).
- Memory-system benchmarks use different setups; their numbers are not comparable with each other.
