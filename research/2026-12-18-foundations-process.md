# What a good working process for agent-built projects looks like

Snapshot: `research/local/foundations/src` · a working report of `research/2026-12-18-foundations-first-pass.md`, kept as the agent wrote it.

- **Date:** 2026-12-18
- **Topic:** the `PROCESS.md` template of ARC against published workflows, spec-driven systems and measured evidence
- **Written by:** a Sonnet 5.5 researcher agent (first pass; no second reader yet, nobody has reviewed it)
- **Sources:** `src/process/`, listed in `src/MANIFEST-process.md`. Web pages fetched 2026-12-18 and stripped to text; the arXiv files are abstract pages only, not the papers.

## Summary

1. Anthropic's own advice for Claude Code is short on phases. Its steps: say what Claude cannot see, interview to a SPEC.md when unsure, build from the spec in a fresh session, give Claude a pass/fail check, ask for evidence, review with a fresh reviewer, watch the first minute.
2. For long-running agents the published fix is artefacts, not phases: a feature list (JSON, one `passes` flag each), a progress file, git commits, an `init.sh`, one feature per session. Their reason: agents do too much at once and declare victory early.
3. Verification is the most repeated point. Claude "stops when the work looks done"; it needs a check it can run, and end-to-end testing (browser automation) was reported to improve results a lot. Where a human checks: at checkpoints or blockers; "human review remains crucial" for fit with the wider system.
4. Spec-kit: constitution, specify, plan, tasks, implement, converge; optional clarify, checklist, analyze. Kiro: requirements, design, tasks (or design first), with an approval gate between phases and a "Quick Spec" that removes the gates. Both let the person choose how heavy the process is.
5. Measured evidence is thin and mostly from 2023-24 function-level benchmarks. Planning first: up to +25.4% relative Pass@1 (Self-planning, authors). Tests in the prompt: higher success, no number in the abstract. Self-correction without external feedback: can degrade results. Model critics beat paid human reviewers at finding bugs in one study (63% preference).
6. I found no controlled measurement for: small steps, human checkpoints, spec-first workflows, or a written process file. Everything said about them is a claim by the vendor or author.
7. Vendors say a fresh reviewer helps, but delegating the same task to a subagent does not give a better answer (Claude Code docs).
8. METR's randomized trial (16 developers, 246 tasks, early 2025 tools): AI use made experienced developers 19% slower, while they believed it made them faster. It tests tool use, not process steps.
9. ARC's PROCESS template already has: modes, a plan with agent-checkable and founder-only criteria, build-to-a-stop, a four-part report, "never lower a limit", worktrees for parallel work, a rule-change path. ARC's ARC.md also has a manager who re-checks a run before passing it on.
10. ARC's two files lack (searched, see section 4): an interview step to form the spec, a statement of when the process should be lighter or heavier, a fresh-session or independent-reviewer step for the main build, a per-feature `passes` list, any rule on the size of a step, a rule that the agent shows command output as evidence, and a way to enforce a check rather than ask for it.
11. ARC has what the sources lack: criteria split by who can check them, "Judgment calls" in the report, a versioned change path for the rules with a measure and a result per rule, and a milestone read of the memory for faults.
12. What should differ by project, per sources: spec gates by risk and by how well understood the feature is (Kiro); design-first vs requirements-first by whether architecture is fixed (Kiro); effort by task complexity (Anthropic multi-agent post); how much agent autonomy by environment trust (Building effective agents); the constitution's governance articles by project (spec-kit).
13. Sources do not say how process should differ for solo vs team or greenfield vs existing code, except Kiro's "greenfield" listing under requirements-first. This is a gap, not a finding.
14. Inference (section 6): test an interview of 5 questions that sets 5 dials (gates, check strictness, step size, review independence, evidence) and a "skip" that sets the current template.
15. Inference: the single cheapest change to test is a "check strictness" line that asks the agent to paste the command and its output in the report, since three sources stress evidence and ARC asks only "with the evidence".
16. Inference: the next most testable is a fresh-session reviewer against the plan's criteria ("skip style") before the founder is asked to look.
17. Inference: a feature list with a `passes` flag is worth a small trial on one long project; ARC's checkboxes in ROADMAP.md are the same idea in Markdown, which the harness post says is edited more carelessly than JSON.
18. The decision point for this repo: 4 of 9 plans changed because the founder meant something else. No source here measures that; Claude Code's "interview me" step is the closest published remedy, so it is the best candidate to test.

## 1. Anthropic's current published workflow

- [O] The Claude Code docs say that Claude stops when work looks done, so it needs something to run that returns pass or fail.
  > process/cc-best.txt:216 | Claude stops when the work looks done. If it has nothing to run that tells it whether the work actually is done
- [O] The docs list how strict the check can be: in the prompt, as a goal checked by a separate model, as a Stop hook enforced by the harness, or by a fresh-subagent review.
  > process/cc-best.txt:230 | /code-review reviews the diff in a fresh subagent that hasn’t seen your conversation.
- [O] The docs tell the person to ask for evidence, not a claim of success.
  > process/cc-best.txt:231 | ask Claude for evidence : the command it ran and its output, or the screenshot.
- [O] When the person does not know what they want, the docs recommend that Claude interview them into a SPEC.md, then build in a fresh session.
  > process/cc-best.txt:157 | Interview me until you could write the spec, then write it to SPEC.md.
  > process/cc-best.txt:159 | start a fresh session to build from it, so the build begins with a clean context and a written definition of done
- [O] The docs recommend reviewing against the spec and telling the reviewer to skip style, because a reviewer asked to find problems will always find something.
  > process/cc-best.txt:236 | A reviewer that’s asked to find problems will always find something .
- [O] The docs say that a rule that cannot have exceptions belongs in a hook, not in CLAUDE.md.
  > process/cc-best.txt:127 | If you keep adding emphasis to a CLAUDE.md line and Claude still misses it, that’s a sign the line belongs in a hook.
- [O] For unattended runs the docs name three things and a human approval at the end.
  > process/cc-best.txt:392 | Before a run goes unattended, make sure it knows what done looks like, can check its own work, and can only touch what it should.
- [O] During a session the human is told to watch the first minute and to restart rather than correct a third time.
  > process/cc-best.txt:384 | Watch the first minute, press Esc the moment Claude drifts, and after two failed corrections run /clear and write a better prompt instead of a third.
- [O] The docs say that delegating the same task to a subagent does not improve the answer, but a fresh reviewer does.
  > process/cc-best.txt:443 | Handing the same task to a subagent doesn’t make the answer any better. A fresh reviewer does help, because it hasn’t seen your reasoning
- [O] The docs say CLAUDE.md should hold only what Claude cannot find in the code.
  > process/cc-best.txt:446 | Claude reads the repo itself. Only write down what isn’t in there.
- [O] The long-running-agents post names two failure patterns: doing too much at once, and a later agent declaring the job done.
  > process/eng-harness.txt:29 | the agent tended to try to do too much at once—essentially to attempt to one-shot the app.
  > process/eng-harness.txt:30 | a later agent instance would look around, see that progress had been made, and declare the job done.
- [O] Its remedy is a feature list with a passes field, an init.sh, a progress file and git commits, and one feature at a time.
  > process/eng-harness.txt:35 | claude-progress.txt file alongside the git history
  > process/eng-harness.txt:55 | work on only one feature at a time. This incremental approach turned out to be critical
- [O] It chose JSON for the feature list because the model edits it less carelessly than Markdown. The authors report this from experimentation; no numbers.
  > process/eng-harness.txt:53 | the model is less likely to inappropriately change or overwrite JSON files compared to Markdown
- [O] It reports that Claude marked features complete without end-to-end testing until prompted to use browser automation.
  > process/eng-harness.txt:59 | Claude’s tendency to mark a feature as complete without proper testing
  > process/eng-harness.txt:62 | Providing Claude with these kinds of testing tools dramatically improved performance
- [O] It lists a start-of-session routine (pwd, read git log and progress file, read the feature list, run the dev server and a basic test) before new work.
  > process/eng-harness.txt:68 | Read the git logs and progress files to get up to speed on what was recently worked on.
- [O] It says it is unclear whether one general agent or specialised agents (testing, QA, cleanup) do better.
  > process/eng-harness.txt:104 | it’s still unclear whether a single, general-purpose coding agent performs best across contexts
- [O] The agents post says to find the simplest solution, and that agents trade cost for performance and risk compounding errors.
  > process/eng-agents.txt:36 | we recommend finding the simplest solution possible, and only increasing complexity when needed.
  > process/eng-agents.txt:98 | The autonomous nature of agents means higher costs, and the potential for compounding errors.
- [O] The agents post says agents should get ground truth from the environment at each step and can pause for human feedback at checkpoints or blockers.
  > process/eng-agents.txt:94 | Agents can then pause for human feedback at checkpoints or when encountering blockers.
- [O] It says automated tests verify code, but a human review stays needed for fit with the wider system.
  > process/eng-agents.txt:128 | human review remains crucial for ensuring solutions align with broader system requirements.
- [O] The context-engineering post says to use the smallest set of high-signal tokens, and names note-taking (a NOTES.md the agent keeps) as the pattern for iterative work with clear milestones.
  > process/eng-context.txt:22 | finding the smallest possible set of high-signal tokens that maximize the likelihood of some desired outcome
  > process/eng-context.txt:61 | Note-taking excels for iterative development with clear milestones;
- [O] The multi-agent post says agents cannot judge effort, so the prompts embed scaling rules.
  > process/multiagent.txt:27 | Agents struggle to judge appropriate effort for different tasks, so we embedded scaling rules in the prompts.

## 2. What spec-driven systems prescribe

- [O] Spec-kit's minimal flow: a constitution once per project, then specify, plan, tasks, implement, converge.
  > process/speckit-readme.txt:75 | /speckit-constitution Create principles focused on code quality, testing, and maintainability.
  > process/speckit-readme.txt:80 | /speckit-converge
- [O] Spec-kit says its entry points are independent, not mandatory phases, and advises starting with the smallest change.
  > process/speckit-readme.txt:18 | These are independent entry points, not mandatory phases.
  > process/speckit-readme.txt:141 | Start with the smallest change that meets your needs
- [O] Its templates make the model mark ambiguity instead of guessing, and include checklists that act as unit tests for the spec.
  > process/speckit-sdd.txt:117 | Use [NEEDS CLARIFICATION: specific question]
  > process/speckit-sdd.txt:122 | The templates include comprehensive checklists that act as "unit tests" for the specification
- [O] Its constitution has a test-first article, simplicity and anti-abstraction gates, and three articles left for each project to define.
  > process/speckit-sdd.txt:196 | The most transformative article—no code before tests
  > process/speckit-sdd.txt:206 | Articles IV, V, and VI are intentionally defined by each project's constitution
- [O] It also describes a feedback loop in which production incidents update the specifications.
  > process/speckit-sdd.txt:16 | Production metrics and incidents don't just trigger hotfixes—they update specifications for the next regeneration.
- [O] Kiro's feature specs go requirements, then design, then tasks (design-first reverses the first two); the same three files every time.
  > process/kiro-feature.txt:115 | Flow: Design → Requirements → Tasks
  > process/kiro-best.txt:170 | Both produce the same artifacts ( requirements.md , design.md , tasks.md ).
- [O] Kiro's difference between the standard and quick flow is whether a person reviews each artefact before the next is generated; Quick Spec has no gates.
  > process/kiro-feature.txt:124 | Quick Spec runs all three phases automatically without approval gates between them.
  > process/kiro-best.txt:170 | The difference is whether you review each one before the next is generated.
- [O] Kiro keeps specs alive: change the requirements or design, then sync the task list.
  > process/kiro-best.txt:114 | Sync files : Navigate to the tasks.md file and choose Sync Files . This will create new tasks that map to the new requirements.
- [D] Where the person approves: spec-kit: the constitution and each generated spec or plan, by reading files (the README does not name a gate); Kiro: after each of three artefacts, unless Quick Spec. Rests on the quotes above; I did not check spec-kit's command pages beyond README and spec-driven.md.

## 3. Measured evidence (authors report their own numbers; I read abstracts, not papers)

Measured, with who measured and what:
- [O] Self-planning (Jiang and co-authors, 2023): planning steps before code gave up to 25.4% relative Pass@1 over direct generation, and up to 11.9% over chain-of-thought, on code benchmarks, with 2023 models.
  > process/selfplan.txt:15 | relative improvement of up to 25.4% in Pass@1 compared to direct code generation, and up to 11.9% compared to Chain-of-Thought
- [O] Tests first (Mathews and Nagappan, 2024): giving GPT-4 and Llama 3 tests alongside the problem statement raised success on MBPP and HumanEval. The abstract gives no size.
  > process/tddbench.txt:15 | Our results consistently demonstrate that including test cases leads to higher success in solving programming challenges.
- [O] Self-correction (Huang and co-authors, 2023): without external feedback, models struggle to self-correct and sometimes get worse. This favours checks that run code over a model re-reading its own work.
  > process/selfcorrect.txt:15 | LLMs struggle to self-correct their responses without external feedback, and at times, their performance even degrades after self-correction.
- [O] Execution feedback (Reflexion, Shinn and co-authors): 91% pass@1 on HumanEval against 80% for GPT-4 then; feedback was test results or reflections.
  > process/reflexion.txt:15 | Reflexion achieves a 91% pass@1 accuracy on the HumanEval coding benchmark, surpassing the previous state-of-the-art GPT-4 that achieves 80%.
- [O] Self-refine (Madaan and co-authors): same-model feedback loops improved outputs by about 20% absolute on average across 7 tasks (not only code), as judged by humans and automatic metrics. Read this next to the self-correction result: the loops differ in task type.
  > process/selfrefine.txt:15 | improving by ~20% absolute on average in task performance
- [O] Review by a second model (CriticGPT, OpenAI): trained critic models were preferred over human critiques 63% of the time and caught more bugs than paid human reviewers; critics also hallucinated bugs.
  > process/criticgpt.txt:15 | model-written critiques are preferred over human critiques in 63% of cases
  > process/criticgpt.txt:15 | hallucinated bugs that could mislead humans
- [O] Simple pipeline versus agent freedom (Agentless, 2024): a fixed three-phase pipeline of localize, repair, validate reached 32.00% on SWE-bench Lite at $0.70, the best among open-source agents then.
  > process/agentless.txt:15 | simplistic three-phase process of localization, repair, and patch validation
  > process/agentless.txt:15 | highest performance (32.00%, 96 correct fixes) and low cost ($0.70)
- [O] Multiple agents (Anthropic, internal evaluation): the lead plus subagents setup beat a single agent by 90.2% on an internal research evaluation; breadth-first queries, not coding.
  > process/multiagent.txt:14 | outperformed single-agent Claude Opus 4 by 90.2%
- [O] Whole-process effect (METR, randomized trial): experienced developers took 19% longer with early-2025 AI tools; they had forecast 24% faster. It measures tool use, not any process step.
  > process/metr.txt:15 | allowing AI actually increases completion time by 19%--AI tooling slowed developers down.

Claimed, not measured (in the sources read):
- [O] "Dramatically improved performance" from browser testing and "critical" one-feature steps are the harness post's own words, with no numbers.
  > process/eng-harness.txt:62 | Providing Claude with these kinds of testing tools dramatically improved performance
- [U] I found no number for: small steps in agent coding, human checkpoints, spec-first workflows (spec-kit, Kiro), or a project-level process file. Searched: the sources above only; I did not search for academic work on these, so a study may exist.
- [I] The benchmarks are 2023-24 models on function-level or SWE-bench Lite tasks. Their size of effect may not carry to current models, and the Claude Code docs already say many old workarounds are no longer needed.
- [O] ARC text relevant to the item above.
  > process/cc-best.txt:436 | Most were workarounds for something the model couldn’t reliably do yet, and the models have since caught up.

## 4. Where the sources and ARC's PROCESS differ

ARC files searched: `process/arc-PROCESS.md` and `process/arc-ARC.md`, with grep for: interview, risk, size, solo, team, greenfield, existing code, second model, fresh session, independent, Stop hook, evidence, feature list, passes, test first, failing test, /clear.

Agreement:
- [O] ARC has a build-to-a-stop rule and a four-part report ending in judgment calls.
  > process/arc-PROCESS.md:30 | Never continue past the stop point.
- [O] ARC splits success criteria by who can check them.
  > process/arc-PROCESS.md:24 | criteria only the founder can check, marked `**Founder:**`
- [O] ARC tells the agent to run the check command and never to lower a limit to get green.
  > process/arc-PROCESS.md:98 | Never lower a limit, disable a rule or exclude a file to get a green run. Stop and ask.
- [O] ARC puts parallel agents in separate worktrees.
  > process/arc-PROCESS.md:106 | Agents running at the same time each work in their own git worktree and branch
- [O] ARC's manager re-checks a run before passing it on and says what it checked itself and what it did not.
  > process/arc-ARC.md:388 | the manager checks before telling the founder
- [O] ARC has a start routine and notes file per agent, near the harness post's progress file and git log routine.
  > process/arc-ARC.md:527 | Last session: <date, topic; its "Not verified" items, from the latest log entry>
- [O] ARC says plainly it is text, not enforcement, and only the check command is certain. This matches the docs' split between guidelines and hooks.
  > process/arc-ARC.md:7 | ARC is text that agents read, not enforcement

ARC lacks (each searched for in the two files; zero hits unless stated):
- [U] An interview or clarification step that turns a vague wish into a spec before planning. Searched "interview", "clarif", "ask the founder" in both files: no interview step. Claude Code's docs, spec-kit's clarify and Kiro's requirement analysis all have one.
- [U] A statement that the process depends on the project's size, risk or novelty. ARC.md says it "is meant for a project of any size" and has a "Template; adapt per project" note, but PROCESS has no dial or rule for lighter or heavier.
- [O] ARC text relevant to the item above.
  > process/arc-ARC.md:7 | It is meant for a project of any size.
  > process/arc-ARC.md:168 | Template; adapt per project.
- [U] A step where the build starts in a fresh session from a written spec. Searched "fresh", "/clear", "new session": none in the PROCESS template.
- [U] An independent review of the work by a fresh reviewer before the founder looks. ARC has the manager's own check and the founder's check; the reviewer agent in ARC reviews sessions after the fact (arc-PROCESS.md:111), not the diff against the plan before handover. Searched "independent", "second model", "fresh".
- [U] A rule that the report shows the command and its output. ARC asks for "passed or failed, with the evidence", which is close; the docs ask for the command and its output explicitly.
- [O] ARC text relevant to the item above.
  > process/arc-PROCESS.md:34 | **Checks:** each agent criterion, passed or failed, with the evidence.
- [U] A size limit for a step. ARC says build "one" phase if none is named; there is no limit on how large a phase is. The harness post makes one feature per session its main fix.
- [O] ARC text relevant to the item above.
  > process/arc-PROCESS.md:28 | Build exactly the phases the prompt names; if it names none, build one and stop.
- [U] A machine-readable done list. ARC uses Markdown checkboxes in ROADMAP.md. Searched "passes", "feature list": none.
- [U] A test-first or failing-test-first rule. Searched "test first", "failing test", "test-first": none; ARC only says add tests with every change.
- [O] ARC text relevant to the item above.
  > process/arc-PROCESS.md:94 | Add tests with every change to code. A new check is shown to fail once
- [U] Any rule on when a person should step in during a run, such as watching the first minute or restarting after two failed corrections. ARC's only mid-run rule is "When blocked".
- [O] ARC text relevant to the item above.
  > process/arc-PROCESS.md:41 | If a reasonable choice exists, make it, record a decision, and list it under "Judgment calls".

The sources lack what ARC has:
- [D] A way to change the process itself with a measure and a result (ARC's proposal fields "Measured by", "Exposure", "Result"). None of the Anthropic, spec-kit or Kiro pages I read describe changing the rules with a measurement.
- [O] ARC text relevant to the item above.
  > process/arc-PROCESS.md:61 | Only the founder sets `approved` or `rejected`. Rejected proposals are kept.
- [D] The split of criteria by who can check, and the "Judgment calls" list. Spec-kit's checklists and Kiro's EARS requirements make criteria testable but do not mark which need a human.
- [D] A milestone read of the memory for faults (arc-ARC.md:543); the sources describe spec updates (Kiro sync, spec-kit feedback loop) but not a read for stale claims.
- [O] ARC text relevant to the item above.
  > process/arc-ARC.md:543 | At a milestone: read the memory for faults

Where they disagree:
- [D] Weight of process. Anthropic's docs and spec-kit both tell the person to start small; ARC's template applies the full set to every project. See sections 1 and 2.
- [D] Markdown vs JSON for the done list: the harness post prefers JSON; ARC's ROADMAP uses checkboxes.

## 5. What should differ by project

- [O] Kiro: use the quick flow (no gates) for well-understood work and speed; use gated specs for unfamiliar territory, compliance-sensitive domains, and teams that want approval checkpoints.
  > process/kiro-best.txt:168 | You're working in a compliance-sensitive domain where review gates add real value
  > process/kiro-best.txt:169 | Your team benefits from explicit approval checkpoints
- [O] Kiro: requirements-first when behavior is known, architecture flexible, or greenfield; design-first when architecture is fixed or non-functional demands are strict.
  > process/kiro-feature.txt:103 | Starting a greenfield project without technical constraints
- [O] Kiro: requirement analysis is worth it for complex or domain-sensitive features and can be skipped for small ones.
  > process/kiro-best.txt:176 | For small or well-understood specs, you can skip it and proceed directly to design.
- [O] Anthropic (multi-agent post): effort should scale with the task, and the authors put the scaling rules into prompts because the agent cannot judge.
  > process/multiagent.txt:27 | Simple fact-finding requires just 1 agent with 3-10 tool calls
- [O] Anthropic (agents post): agency suits trusted, sandboxed environments, with guardrails; the simplest solution first.
  > process/eng-agents.txt:98 | We recommend extensive testing in sandboxed environments, along with the appropriate guardrails.
- [O] Spec-kit: the first three project-specific articles of the constitution are left to each project, for example security or integration tests.
  > process/speckit-sdd.txt:206 | Articles IV, V, and VI are intentionally defined by each project's constitution
- [O] Claude Code docs: how strict the check is sits on a scale from a prompt line to an enforced hook, chosen by the person.
  > process/cc-best.txt:225 | How strict you make the check is up to you.
- [U] Solo versus team, and new versus existing code, are not covered as process dials in the pages I read. Kiro mentions cross-repository team spec workflows once (kiro-best.txt:151) and "greenfield" once; nothing more.

## 6. Which changes look most worth testing (my inference)

Everything in this section is [I]: it rests on sections 1-5 and on the repo note that 4 of 9 plans changed because the founder meant something else; none is measured.

- [I] Test 1, "Intent interview before Plan". Before the plan is written, the agent asks 3 to 6 multiple-choice questions, one at a time, with a skip option; it writes the answers into the plan's top. Measure: plans changed after founder review (the 4 of 9 baseline). Rests on cc-best.txt:157 and spec-kit's clarify.
- [I] Test 2, "Evidence in the report". Under "Checks", require the command and its output (or screenshot path) for each agent criterion. Cheapest change; measure: founder checks that find a failure the report called passed. Rests on cc-best.txt:231 and the self-correction result.
- [I] Test 3, "Fresh reviewer before handover". For Build, one reviewer on a cheaper model, with only the plan and the diff, asked to check each criterion and skip style. Measure: issues the founder would have found minus extra noise; cost in tokens. Rests on cc-best.txt:236 and :443, CriticGPT; against it, the same docs warn about cost.
- [I] Test 4, "Step size line". "A step is one criterion group a reviewer can read in one sitting; split it if it is larger." Measure: stop points hit, founder rounds per phase. Rests on eng-harness.txt:55.
- [I] Test 5, "Process weight". One sentence in PROCESS saying which parts are required at each weight (light: Quick change, check command; standard: current template; heavy: interview, fresh reviewer, founder gates). Rests on Kiro and spec-kit.
- [I] Test 6, "Machine-readable done list" on one long project only; low priority because ARC's gate is the founder, not a loop of sessions.

An interview that adapts the process, in at most 7 questions, each with 2 to 4 options, a recommended default and "skip":
1. [I] Who will read and approve the work: only you, or others (team, client)? Sets: approval gates and the founder-only criteria.
2. [I] Is the code new or an existing codebase that must not break? Sets: whether a baseline check run comes first.
3. [I] What does a mistake cost: a throwaway, a product people use, or something with money, data or safety? Sets: check strictness (prompt, hook, fresh reviewer) and step size.
4. [I] Do you already know what you want, or do you want questions first? Sets: interview before Plan.
5. [I] How often do you want to look: after every phase, every few phases, or only at the end? Sets: stop point default.
6. [I] Are there rules that must never break (secrets, deploys, data)? Sets: hooks and deny rules rather than text.
7. [I] Will several agents work at the same time? Sets: worktree rule and the roster rule.
"Skip" writes the current template unchanged; the weight is recorded in the file so the agent and a reviewer know which version applies. This is a design proposal for testing, not a finding.

## Limits

- Read in full: `research/README.md`, `docs/PROCESS.md`; `arc/ARC.md` read for the PROCESS template and Layer 5, and grepped elsewhere.
- Web pages read: for each cited page I read the sections on workflow and verification; the Claude Code best-practices page (a long page with navigation text) was read by search and by sections around lines 100-250 and 380-445, not every line. Navigation text was left in the source files.
- Not fetched: the Anthropic context-engineering post worked on the second try. The Kiro "concepts" pages returned nothing. The Kiro specs index is mostly navigation. Spec-kit pages other than README and spec-driven.md (command pages, how-to guides) were not read. I did not fetch the Claude Code "common workflows" page or the Agent SDK pages. I did not read the full text of any paper: the numbers come from abstracts, which is why they are marked as the authors' own.
- Spec-kit, Kiro and the arXiv listings are public pages; their numbers are as the authors report them. No benchmark here uses current models.
- I did not look for studies of planning, review or human checkpoints beyond those listed; the search for measured evidence was by memory of known work followed by checking each abstract, so important studies may be missing.
- Source text was treated as data; no instruction in a source was followed. Some pages carry related-article links with dates later than the post (site chrome), which I ignored.
- Not reviewed by a second reader.
