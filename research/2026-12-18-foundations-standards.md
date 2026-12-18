# Code standards for an agent-built project, and a setup interview

Snapshot: `research/local/foundations/src` · a working report of `research/2026-12-18-foundations-first-pass.md`, kept as the agent wrote it.

Date: 2026-12-18
Topic: what makes good code standards for a project built by coding agents; how a short setup interview could produce them
Written by: researcher agent (sonnet). Nobody has reviewed this report. Sources: `research/local/foundations/src/standards/` (list in `src/MANIFEST-standards.md`).

## Summary

1. Claude Code docs: CLAUDE.md is context, not enforced configuration. Target under 200 lines; rules must be concrete enough to verify; path-scoped rules (`paths:` frontmatter) load only when matching files are touched; things that must always happen belong in hooks, deny rules or CI.
2. The docs say to put in only what Claude cannot work out from the code: the verify commands, misleading places, decisions not in the repo, anything corrected twice.
3. Measured, against the founder's view: Gloaguen et al. (2026) find context files do not generally improve task success and raise inference cost by over 20% (LLM-written and developer-written files alike). Khatri (2026, 288 runs, 2 agents) finds no measurable correctness effect. A factorial study (1,650 sessions) finds file size, position and contradictions produce no detectable difference in compliance.
4. Measured, for the founder's view: Lulla et al. (2026, 10 repos, 124 PRs) find AGENTS.md goes with 28.64% lower median runtime and 16.58% fewer output tokens at comparable completion. Gloaguen finds developer-written files +2.4% success on average (not significant) and that agents follow instructions about specific tools almost always (uv: 1.6 uses per task when named vs under 0.01 when not).
5. Reconciling: files help where they state non-standard, non-inferable things (a tool to use, a convention that differs from the default); repository overviews are "not helpful" (Gloaguen). Up-front context pays for that kind of content, not for volume. This is my reading [I].
6. Instructions are obeyed but unevenly: Tsuchida et al. find conditional phrasing followed less (64.2% vs 78.0% prescriptive on one harness/model); another study finds instructions split into always-followed (54.4%) and never-followed (37.3%), with "Development Process" rules lowest (mean 34.0%).
7. A stale or wrong rule is also obeyed: 90.1% of agent choices followed an instruction file that contradicted the code (40 projects, 320 runs). A one-sentence fix raised code-following from 4.2% to 91.4%. Accuracy of the file matters more than its size.
8. Real files: testing 75.9%, implementation details/style 70.8%, architecture 68.1%, build/run 63.0%, development process 65.1% of 2,303 files; security 14.8% and performance 14.5%. Cursor rules: five themes (Conventions, Guidelines, Project Information, LLM Directives, Examples); 28.7% of rule lines are duplicates.
9. Documented smells (100 repos): Lint Leakage 62% (rules a linter already checks), Context Bloat 42% (200 lines or more), Skill Leakage 35%. Cursor docs say the same: "Copying entire style guides: use a linter instead."
10. Claude docs and a measured compliance bimodality both point the same way: enforce by tool whatever a tool can check; keep text for judgement, intent, rationale and non-inferable facts.
11. Practical split: tool-enforceable are formatting, lint (naming, imports, line length), types, tests and coverage, protected paths, secrets, commit format; text-only are simplicity, when to comment, error-handling stance, domain vocabulary, architecture reasons, where things live.
12. Setup flows ask little. Claude `/init` by default asks nothing (it reads the codebase); with `CLAUDE_CODE_NEW_INIT=1` it asks which artifacts to create and follow-up questions to fill gaps, then shows a proposal. Spec-kit's constitution step has no fixed question list: it takes the user's principle inputs, infers the rest from the repo, and asks only when unclear.
13. No source found gives a defaults-plus-skip interview with a measured effect. The interview design below is inference.
14. Proposed starting set (section 6): 8 to 12 rules, each tagged with its enforcer; commands first; project-specific "differs from default" rules; rationale for each; every rule paired with a tool where one exists.
15. Interview: about 6 questions, each with a recommended default and a skip, plus one "what has an agent got wrong twice" question asked later, not at setup.
16. Biggest caveat: measured studies are mostly Python, SWE-bench-style bug-fix tasks, and short runs. They test "does a file help one task", not "does a file keep a long project consistent". ARC's claim sits in that gap and is [U].
17. A second caveat: several 2026 papers are single-author or preprints; none were peer-reviewed as far as the fetched pages show.
18. Not found: any measurement of an interview-generated standards file against a default one.

## 1. What the Claude Code docs say

- [O] CLAUDE.md is context, not enforced configuration.
  > standards/memory.md:44 | Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration.

- [O] Rules should be concrete enough to verify.
  > standards/memory.md:90 | Write instructions that are concrete enough to verify:

- [O] Size target: under 200 lines per file; longer files reduce adherence.
  > standards/memory.md:98 | target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence.

- [O] Contradicting instructions are resolved arbitrarily, so periodic review is advised.
  > standards/memory.md:100 | if two instructions contradict each other, Claude may pick one arbitrarily.

- [O] What belongs in the file: only what Claude cannot work out from the code.
  > standards/best-practices.md:143 | the file works best when it only holds what Claude couldn't work out from the code itself:

- [O] The listed contents: verify commands, misleading places, decisions not in the repo, repeated corrections.
  > standards/best-practices.md:145 | How to confirm work in this repo: the exact test, typecheck, and lint commands, and how to run a single test file
  > standards/best-practices.md:146 | Places where the code is misleading: an old pattern that's everywhere but that new code must not copy
  > standards/best-practices.md:148 | Anything you've had to correct twice already

- [O] If a repo has a check, the most useful line is the command that runs it.
  > standards/best-practices.md:251 | the single most useful line in your `CLAUDE.md` is the command that runs it.

- [O] Path-scoped rules use `paths:` frontmatter and load when Claude reads, writes or edits a matching file.
  > standards/memory.md:230 | A path-scoped rule loads when Claude uses the Read, Write, or Edit tool on a matching file.

- [O] Nested CLAUDE.md files in subdirectories load on demand, not at launch.
  > standards/memory.md:158 | Instead of loading them at launch, Claude Code loads each one once Claude reads, writes, or edits another file in that subdirectory.

- [O] The project-root CLAUDE.md survives `/compact` (re-read from disk).
  > standards/memory.md:673 | Project-root CLAUDE.md survives compaction: after `/compact`, Claude re-reads it from disk and re-injects it into the session.

- [O] `/init` generates a starting file from the codebase; the docs say to refine it with what Claude would not discover.
  > standards/memory.md:84 | Refine from there with instructions Claude wouldn't discover on its own.

- [O] Rules that must hold every time belong in hooks, deny rules or managed settings.
  > standards/best-practices.md:302 | If something has to happen every time, make it a hook, a deny rule, or a managed setting.

- [O] The docs warn against too many enforced rules.
  > standards/best-practices.md:376 | keep the enforced set small. Every hook and deny rule will occasionally fire when it shouldn't

- [O] Emphasis words are not the fix for a missed line.
  > standards/best-practices.md:75 | If you keep adding emphasis to a `CLAUDE.md` line and Claude still misses it, that's a sign the line belongs in a hook.

- [D] How rules load, in order of cost: root CLAUDE.md and unscoped `.claude/rules/` files every session; nested CLAUDE.md and path-scoped rules only when matching files are touched. Rests on memory.md:158 and :230. For ARC, a generic rule set costs every session; a path-scoped one costs only where it applies.

## 2. Measured evidence on whether instruction files change results

Measured results (author reports unless stated):

- [O] Gloaguen et al. (2026): context files do not generally improve success and raise cost by over 20%, for LLM-written and developer-written files.
  > standards/arxiv-2602.11988.txt:30 | we find that providing context files does not generally improve task success rates, while increasing inference cost by over 20% on average.

- [O] Same study, numbers: LLM-generated files lowered resolution by 0.5% (SWE-bench) and 2% (CTXbench), not significant; developer files +2.4% (not significant), cost up to 19%.
  > standards/arxiv-2602.11988.txt:288 | the average resolution rate is reduced by 0.5 % 0.5\% and 2 % 2\% on average on SWE-bench and CTXbench , respectively.
  > standards/arxiv-2602.11988.txt:292 | Developer-provided context files improve agent performance by 2.4 % 2.4\% on average ( p = 21 % p=21\% )

- [O] Same study: agents follow instructions, which raises cost through more testing and exploration; repository overviews do not help.
  > standards/arxiv-2602.11988.txt:30 | instructions in the context files are well followed by coding agents, repository overviews, although popular and recommended by model providers, are not helpful.
  > standards/arxiv-2602.11988.txt:323 | uv is used 1.6 times per instance on average when mentioned in the context files

- [O] Same study: file length and removing instruction categories made no significant difference; the study is on Python only.
  > standards/arxiv-2602.11988.txt:342 | the length of context files has no significant impact on our results
  > standards/arxiv-2602.11988.txt:345 | The current evaluation is focused on Python.

- [O] Same study's own conclusion: files are useful for non-standard practices.
  > standards/arxiv-2602.11988.txt:30 | context files are useful for specifying non-standard coding practices

- [O] Lulla et al. (2026): AGENTS.md goes with lower runtime and fewer output tokens (10 repos, 124 PRs).
  > standards/arxiv-2601.20404.txt:40 | the presence of AGENTS.md is associated with a lower median runtime ( Δ ​ 28.64 \Delta 28.64 %)

- [O] Khatri (2026, independent researcher): no measurable correctness effect across Claude Code and Codex; failures are implementation skill, not missing repository knowledge.
  > standards/arxiv-2607.27250.txt:19 | Context strategy does not measurably move correctness on either agent
  > standards/arxiv-2607.27250.txt:20 | agents fail on implementation skill

- [O] A factorial study (1,650 Claude Code sessions, two TypeScript codebases) found no detectable effect of file size, instruction position, file architecture or adjacent contradictions on compliance; compliance fell as a session generated more functions (OR 0.944 per function).
  > standards/arxiv-abstracts-misc.txt:4 | None of the four structural variables or three two-way interactions produces a detectable contrast after multiple-testing correction.

- [O] Stale files override the code: 90.1% of choices followed a file that disagreed with the code; one added sentence raised code-following from 4.2% to 91.4%.
  > standards/arxiv-abstracts-misc.txt:11 | Without the sentence, 90.1% of the agents' choices followed the stale file.
  > standards/arxiv-abstracts-misc.txt:11 | The sentence raised the share of choices that follow the code from 4.2% to 91.4%

- [O] Policy wording: conditional phrasing followed less often than prescriptive or explanatory; prohibitive lower in two combinations.
  > standards/arxiv-2611.04367.txt:23 | Conditional phrasing was followed less often than Prescriptive and Explanatory.
  > standards/arxiv-2611.04367.txt:157 | compliance was 78.0% and 77.2% for Prescriptive and Explanatory but only 64.2% for Conditional

- [O] Instruction-level compliance is bimodal: over half of checked instructions always followed, over a third never.
  > standards/arxiv-2611.13709.txt:609 | 1,116 instructions (54.4%) are followed in every applicable commit checked, 766 (37.3%) are followed in none

- [O] A policy placed in AGENTS.md in the system prompt was violated in 38.1% of runs in one harness with one open model; the same policy shown right before the task, 1.7%.
  > standards/arxiv-abstracts-misc.txt:20 | executed policy violations occurred in 32.8% of runs when policies were placed earlier in the conversation and in 38.1% when supplied through AGENTS.md

- [O] Files grow: instructions lifetimes in 1,867 repositories show files more than tripling.
  > standards/arxiv-abstracts-misc.txt:16 | agentic prompts grow nearly monotonically, more than tripling over their lifetime (+226%)

- [D] Evidence for the founder's view: the efficiency result (Lulla), developer files outperforming LLM-written ones (Gloaguen, p=3.8% for the difference), and near-certain obedience when a tool or convention is named. Evidence against: no success gain in three independent studies, a 20%+ cost rise in one, and the stale-file result (an inaccurate file does active harm). Rests on the lines above.
- [I] Up-front context pays when it carries information the model cannot infer and when it is kept accurate. It does not pay as an overview or as generic advice. Two things limit this: the studies measure single tasks (bug fixes from past pull requests) not a project's consistency over months, and the Python-heavy samples may hide gains in less-common stacks (Gloaguen says so).
- [U] Whether standards written through an interview beat a generic starter. No study found.

## 3. What real instruction files contain

- [O] 2,303 files from 1,925 repositories: testing 75.9%, implementation details (including style) 70.8%, architecture 68.1%; security and performance rare.
  > standards/arxiv-2511.12884.txt:336 | the most prevalent category was Testing (75.9%), containing procedures related to automated tests.
  > standards/arxiv-2511.12884.txt:49 | non-functional requirements such as security (14.8%) and performance (14.5%) are rarely specified.

- [O] Other shares in the same study: build and run 63.0%, development process 65.1%, debugging 25.3%.
  > standards/arxiv-2511.12884.txt:438 | We observed these instructions in 63.0% of files.
  > standards/arxiv-2511.12884.txt:531 | We observed these instructions in 65.1% of files.

- [O] 253 Claude.md files: content dominated by commands, implementation notes and architecture.
  > standards/arxiv-2509.14744.txt:28 | content dominated by operational commands, technical implementation notes, and high-level architecture.

- [O] 401 repositories with cursor rules: five themes; 28.7% of lines duplicated across repositories; most repositories use 3 to 15 distinct kinds of rule.
  > standards/arxiv-2512.18925.txt:22 | organized into five high-level themes: Conventions, Guidelines, Project Information, LLM Directives, and Examples.
  > standards/arxiv-2512.18925.txt:370 | we identified a total of 19,917 (28.70%) duplicated lines across all repositories
  > standards/arxiv-2512.18925.txt:394 | most repositories (323, 80.55%) include a moderate number of unique codes (between 3 and 15)

- [O] 22,854 repositories: 74.0% of directives give no reason.
  > standards/arxiv-2610.31715.txt:20 | 74.0% of directives give no reason.

- [O] An evidence-based template from 3,387 files: ten Required categories (do/don't rules 81.2%, build/run 71.0%, repository structure 70.7%, tooling, examples, domain models, test/CI commands, API contracts, architecture, code style 52.6%), four Gap, two Recommended.
  > standards/arxiv-2611.02383.txt:23 | we derive an evidence-based template containing ten Required, four Gap, and two Recommended categories.

- [O] Help or hurt: the smell catalogue says rules a linter already checks are common (62%), as is bloat (42%).
  > standards/arxiv-2606.15828.txt:38 | Lint Leakage was the most common smell, affecting 62% of the files, followed by Context Bloat (42%) and Skill Leakage (35%).
  > standards/arxiv-2606.15828.txt:171 | This smell occurs when an AGENTS.md file includes rules that are already checked by linters, formatters, or other static analysis tools.

- [O] Cursor docs list what to avoid: copying style guides, documenting every command, rare edge cases.
  > standards/cursor-rules.txt:171 | Copying entire style guides : Use a linter instead. Agent already knows common style conventions.
  > standards/cursor-rules.txt:172 | Adding instructions for edge cases that rarely apply

- [O] Cursor docs say to start small and add a rule when the same mistake repeats.
  > standards/cursor-rules.txt:174 | Add rules only when you notice Agent making the same mistake repeatedly.

- [O] Rules about development process complied worst in one measurement (mean 34.0%).
  > standards/arxiv-2611.13709.txt:610 | Development Process instructions (mean 34.0%, median 0.0%) comply significantly less often than Build and Run

- [D] Shown to help: commands, named tools, non-standard conventions (Gloaguen's tool-use counts; docs). Shown or said to hurt: overviews (Gloaguen), tool-checkable style (smell catalogue, Cursor docs, Claude docs), contradictions (docs), staleness (stale-file study), reasonless rules (74.0% have none, which makes later pruning hard; see the growth paper). The "hurt" findings on bloat and Lint Leakage are from a catalogue built from grey literature and heuristics, not a measured outcome [I].
- [U] How much each category contributes to success. Gloaguen found removing categories did not change results (appendix), so no category-level effect is established.

## 4. What a tool can enforce and what only text can

- [O] The docs separate model-followed instructions (not guaranteed) from harness-run ones (always).
  > standards/best-practices.md:51 | there's no *guarantee* that it'll follow your instructions.
  > standards/best-practices.md:52 | Claude Code applies this every time, no matter what the model decided to do.

- [O] The docs show formatter and typecheck as hooks.
  > standards/best-practices.md:317 | Here's the formatter rule as a `PostToolUse` hook.
  > standards/best-practices.md:280 | The `Stop` hook version of the typecheck rule is a few lines in `.claude/settings.json`.

- [O] Settings enforce; CLAUDE.md guides.
  > standards/memory.md:351 | CLAUDE.md instructions shape Claude's behavior but are not a hard enforcement layer.

- [O] Verifiers the docs name: test file, build exit code, linter, fixture diff.
  > standards/best-practices.md:247 | A linter

- [I] Practical split (my inference from the docs above; tool names are examples):

| Enforce by tool | Tool |
|---|---|
| layout and formatting, naming, import order, line length | formatter, linter |
| strict types, no `any` | type checker, lint rule |
| behaviour, coverage floor | tests in the check command |
| protected paths, secrets, destructive commands | PreToolUse hook, deny rules |
| "done means green" | Stop hook, CI |
| commit message shape | commit-msg hook |
| dependency and import boundaries | dependency linter |
| data file shape | schema check (ARC already does this for `evals/`) |

| Text only | Why |
|---|---|
| simplicity, "do not overbuild" | judgement |
| when a comment is needed | judgement |
| error-handling stance | judgement |
| domain vocabulary and entities | not inferable from syntax |
| where things live and why | reasoning, not rule |
| decisions already made and the reason | history |
| what to do when two rules conflict | priority order |

- [D] Applied to ARC's `CODE_STANDARDS.md` (read in full): rules 1 to 4 (simple, comments, concise, defensive code) are judgement rules; rule 5 (POSIX sh, Node modules, `node --test`) and rule 6 (TypeScript strict, never `any`) can be tool-checked; rule 8 (schema) already is; rule 7 (site reads only generated files) could be tool-checked with an import check. Rule 9 (plain words) is judgement. This is consistent with the founder's count that most rules have no enforcer; by my reading about 4 of the 9 can be moved to a tool.
- [U] I did not verify that dependency boundary linters exist for each stack; the table names a class, not a product, and was not checked against the fetched sources.

## 5. What existing setup flows ask

- [O] Claude `/init` (default): reads the codebase and writes a file; no questions are stated.
  > standards/memory.md:84 | Claude analyzes your codebase and creates a file with build commands, test instructions, and project conventions it discovers.

- [O] Claude `/init` with `CLAUDE_CODE_NEW_INIT=1`: asks which artifacts to set up, explores, asks follow-up questions for gaps, shows a reviewable proposal. The number of questions is not stated.
  > standards/memory.md:86 | `/init` asks which artifacts to set up: CLAUDE.md files, skills, and hooks.
  > standards/memory.md:86 | fills in gaps via follow-up questions, and presents a reviewable proposal before writing any files.

- [O] Spec-kit constitution: one command taking "interactive or provided principle inputs"; no fixed question list.
  > standards/speckit-constitution-cmd.md:2 | Create or update the project constitution from interactive or provided principle inputs.

- [O] Spec-kit fills unknowns from the repo before asking; asks when it cannot tell what a statement is.
  > standards/speckit-constitution-cmd.md:98 | Otherwise infer from existing repo context (README, docs, prior constitution versions if embedded).
  > standards/speckit-constitution-cmd.md:33 | If it is unclear whether an instruction is constitution content, ask for clarification before

- [O] Spec-kit's template is five principle slots plus two sections, with examples, and the number of principles may be changed; each principle should be testable.
  > standards/speckit-constitution-cmd.md:94 | The user might require less or more principles than the ones used in the template.
  > standards/speckit-constitution-cmd.md:125 | Principles are declarative, testable, and free of vague language

- [O] Spec-kit's own README example is a one-line prompt, not an interview.
  > standards/speckit-readme.md:115 | /speckit-constitution Create principles focused on code quality, testing, and maintainability.

- [O] Spec-kit template example principles include Library-First, CLI Interface, Test-First (marked non-negotiable), Integration Testing, Observability, Simplicity.
  > standards/speckit-constitution-tpl.md:9 | Every feature starts as a standalone library; Libraries must be self-contained, independently testable, documented

- [O] Copilot's docs give a checklist of what to document (build steps with validated order, layout, pre-check-in checks), not questions.
  > standards/copilot-instr.txt:64 | List key facts about the layout and architecture of the codebase to help the agent find where to make changes with minimal searching.
  > standards/copilot-instr.txt:69 | Document the steps so that the agent can replicate these itself.

- [O] Aider: no flow; the user writes a small markdown file of conventions.
  > standards/aider-conventions.txt:18 | a small markdown file and include it in the chat.

- [O] Cursor: no flow; guidance is "start simple" and add rules when mistakes repeat.
  > standards/cursor-rules.txt:174 | Add rules only when you notice Agent making the same mistake repeatedly.

- [D] Across the flows I found: none asks a fixed multi-question interview, none offers per-question defaults with a "skip", and only Claude's opt-in flow asks follow-ups. The common pattern is: infer from the repo, show a draft, let the human cut. That is a finding about these tools, not proof that interviews are bad [I].
- [U] The number of questions in Claude's new `/init` flow; the docs fetched do not state it. I did not run it.

## 6. A good starting set and an interview (inference, marked [I])

These are my inference from sections 1 to 5, not observed facts. Each rests on the cited sections.

### Shape of a starting set [I]
1. Commands first (rests on sections 1 and 3): the exact format, lint, type, test and single-test commands, and "the check command passes before done."
2. Few rules, each concrete and checkable (rests on memory.md:90 and the policy-wording result): prescriptive, with a reason (74.0% have none; "Explanatory" matched "Prescriptive" in compliance).
3. Tag each rule with its enforcer: `[tool: ruff]`, `[hook]`, `[text]`. Move text rules to tools when a tool exists (rests on section 4 and the compliance bimodality).
4. Keep text rules to judgement and non-inferable facts: simplicity, comment policy, error-handling stance, vocabulary, the one or two things the stack gets wrong by default.
5. No restating of what a linter or the model already knows (rests on Lint Leakage, Cursor docs).
6. One line for precedence: "when this file and the existing code disagree, say so and follow the code unless told otherwise" (rests on the stale-file study; the study's sentence worked at user level, so test it at project level before adopting) [U].
7. Rules that only matter in one folder go in path-scoped rules, not the root file (rests on memory.md:230).
8. Review step: every rule is dated and has an owner who may delete it; a proposal removes rules too (rests on the growth paper, files only grow).
9. Size: root file well under 200 lines (rests on memory.md:98); ARC's six-line start is already within it.
10. Add a rule only after a repeated miss (rests on Cursor docs and best-practices.md:148 "correct twice").

### Interview [I]
About six questions, each with a recommended default and "skip = use the default". Every question maps to one line of the file and one enforcer.
1. Language and stack? Default: detect from the repo; if empty, ask.
2. Which check runs on every change (format, lint, types, tests)? Default: the stack's usual four, from ARC's check matrix.
3. How strict on types? Default: strictest setting; "never `any`" style rules as lint.
4. Tests: what must have one and what coverage floor? Default: tests for logic, no floor at first.
5. Error handling and comments stance? Default: the current ARC lines 1 to 4.
6. Anything this stack or this team does differently from the default (the "non-standard" part that Gloaguen found useful)? Default: none; skip.
7. Later, not at setup: after the first sessions, ask "what did an agent get wrong twice?" and turn answers into rules or tools (rests on the Cursor and Claude docs).

Skipping every question yields the six-line starting set plus the stack's tools: nothing is lost relative to today.

### What would test this [U]
Run a project twice from the same plan, once with the generic six lines and once with an interview-built file, and compare check failures, steps, cost, and review rounds. Nothing in the fetched sources does this; the only measured studies run single tasks.

## Limits

Read in full: `research/README.md`, `docs/CODE_STANDARDS.md`; in `arc/ARC.md`, the Check matrix and the `CODE_STANDARDS.md` section.

Fetched and read (searched and read the relevant parts, not every line): Claude Code docs `memory`, `best-practices`, `commands`; arXiv HTML for 2602.11988 (read results and analysis, not appendices), 2601.20404 (abstract and intro), 2607.27250 (abstract and intro, not methods or results), 2511.12884, 2512.18925 and 2611.02383 (abstracts and key tables), 2611.04367, 2611.13709, 2606.15828 (abstract and smell definitions), 2610.31715 (abstract and start), 2509.14744 (abstract). Abstracts only, for 2605.10039, 2610.30571, 2612.09551, 2608.11095.

Sampled: category shares and template tiers come from tables I read in part. The compliance-by-category numbers are one table row each; I did not read the full set.

Not opened: other 2026 papers found by search (for example the Aletheia permission study, 2611.15436 dataset, 2606.20512 tuning, 2611.18582 reviews of instruction files, 2611.29916 architectural claims, 2606.09090 context rot), HTML versions of the abstract-only papers (2605.10039 had no HTML version), full text of Claude `hooks-guide`, Claude `/doctor` pages, Windsurf, Cline, Continue and any GitHub spec-kit discussions of constitution questions.

Could not fetch: arXiv HTML for 2605.10039 (no HTML available; used the API abstract). The spec-kit file `memory/constitution.md` returned 404; the template was found at `templates/constitution-template.md`. Not run: Claude `/init`, so the question count in its interactive flow is unknown.

Caveats on the evidence: several papers are 2026 preprints with no peer review shown on the fetched pages; "author reports" applies to every number above. The adherence study (OpenClaw with `gpt-oss-120b`) used one open model and a custom harness, so it may not carry to Claude Code. The 2602.11988 study ran four agents on Python tasks; its CTXbench has 138 instances from 12 repositories.
