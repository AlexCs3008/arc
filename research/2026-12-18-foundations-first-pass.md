# A project's foundations: code standards, process, and a setup interview · 2026-12-18

Date: 2026-12-18 · Topic: what good code standards and a good working process are for a
project built by agents, and what an interview that sets them up should look like ·
Snapshot: `research/local/foundations/src` (manifests there), pages as served 2026-12-18 ·
written by: the session (Fable), from three Sonnet researchers and five Sonnet simulations ·
**reviewed by: nobody** (no second reader on another model yet; D-023 asks for one before a
proposal rests on this).

Working reports: `research/2026-12-18-foundations-standards.md` and `...-process.md` (as the
agents wrote them; quotes checked). Not in git, under `research/local/foundations/`:
`reports/own-evidence.md`, the draft interview `interview-v0.md`, and `sims/` (five files,
each with its transcript and the two files the interview produced).

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown. Here [O] is kept
for what the session read in a source copy, with its quote. What an agent's working report or a
simulation says is [D]: it rests on that file, which the session did not check line by line.

## Summary

1. The founder's bet: pay context at the start so that agents inherit a file system that makes
   them work far better. The measured evidence neither confirms nor refutes it: instruction
   files show no gain in task success in three studies, a cost rise in one and a time saving in
   another. All of them measure single tasks, not a project over months (section 1).
2. What the studies do agree on: content pays when it says what the agent cannot work out from
   the code, and is kept true. Agents obey a stale file over the code. Rules a tool can check
   do not belong in text. Process rules are the kind followed least (section 1).
3. This repo's own record: of 16 corrections by the founder, none was about code quality; 10
   were about look or meaning. No problem caused by code style was found anywhere (section 2).
4. For process, the closest published remedy for "the founder meant something else" is an
   interview before a plan. ARC's template has none, and no rule for lighter or heavier
   process by project (section 3).
5. A 12-question interview was drafted and played through with five founders. It was better
   than today's templates for three, narrowly, and no better for two. In every run the value
   came from free text and from two or three process questions, not from the lettered code
   questions (section 4).
6. The simulations point to a different shape: read the brief and the repo, write a proposal
   with every assumption shown, and ask only what those leave open (section 5).
7. They also found four limits in ARC itself: no way to adopt code that already fails its
   checks, one founder as the only approver, one weight for a whole project, and no place for
   what data an agent may see (section 6).
8. Nothing is proposed. Section 7 lists what could be tried on the second project.

## 1. What is measured about instruction files

- [O] One study: context files do not generally raise success, and cost over 20% more.
  > standards/arxiv-2602.11988.txt:30 | we find that providing context files does not generally improve task success rates, while increasing inference cost by over 20% on average.
- [D] Two more find no measurable effect on correctness, and a fourth finds lower runtime and
  fewer output tokens at comparable completion (the standards report, section 2, with quotes).
- [O] A stale file wins over the code; one sentence reverses that.
  > standards/arxiv-abstracts-misc.txt:11 | Without the sentence, 90.1% of the agents' choices followed the stale file.
  > standards/arxiv-abstracts-misc.txt:11 | The sentence raised the share of choices that follow the code from 4.2% to 91.4%
- [O] Rules a linter already checks are the most common fault in such files.
  > standards/arxiv-2606.15828.txt:38 | Lint Leakage was the most common smell, affecting 62% of the files, followed by Context Bloat (42%) and Skill Leakage (35%).
- [O] Process instructions are complied with least.
  > standards/arxiv-2611.13709.txt:610 | Development Process instructions (mean 34.0%, median 0.0%) comply significantly less often than Build and Run
- [O] Wording matters: plain prescription beats conditions.
  > standards/arxiv-2611.04367.txt:157 | compliance was 78.0% and 77.2% for Prescriptive and Explanatory but only 64.2% for Conditional
- [O] Claude Code's own documentation: what must always happen is not left to text.
  > standards/best-practices.md:302 | If something has to happen every time, make it a hook, a deny rule, or a managed setting.
- [O] And it gives a size for the file loaded in every session.
  > standards/memory.md:98 | target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence.
- [I] Read together: the bet holds for content that is specific, not inferable and true, and
  fails for overviews and generic advice. So the question for ARC is not how much context a
  project starts with but which lines, and who keeps them true.
- [U] Whether a standards file keeps a long project consistent. No study read measures it; the
  abstract-only papers and the single-author preprints are named in the standards report.

## 2. What this repo's record says

From `research/local/foundations/reports/own-evidence.md`; the classes are one agent's.

- [D] 16 corrections or redirects by the founder in 40 log entries: look or taste 5, meaning
  misread 5, scope 3, a process step skipped 1, other 2, code quality 0.
- [D] No record of a problem caused by code style or quality, searched in logs, decisions,
  reviews, proposals and all commit subjects.
- [D] The reviewer's "one change" in 46 records (3 here, 43 in RingoStar, counts only): the
  task or context given 16, tools or environment 16, verification 6, process 5, scope 1, code
  quality 1, none 1.
- [D] Rules kept: stopping at the named phase, "Judgment calls" (29 of 40 entries), the
  proposal path. Rules broken: a test with every code change (9 of 25 commits touching
  `scripts/` changed no test); a short word from the founder read as a larger step, 3 times.
- [D] ARC's Layer 1 templates are the same text in v0.1 and v0.4. Every process change so far
  was made to this project's own files.
- [I] Here, the process file is where the gain is. Code standards have no fault to fix in
  this record. [U] Whether that holds for another founder, stack or team.

## 3. What published process guidance has that ARC's template lacks

From `research/2026-12-18-foundations-process.md`, sections 1, 2 and 4.

- [O] An interview into a written spec, then a fresh session to build from it.
  > process/cc-best.txt:157 | Interview me until you could write the spec, then write it to SPEC.md.
- [D] ARC's two files have no interview or clarify step, no rule that the weight of the process
  follows the project, no rule that a report pastes the command and its output, and no review
  of the diff against the plan before handover (each searched; the process report, section 4).
- [D] ARC has what the sources lack: a measured path for changing rules, criteria split by who
  can check them, and "Judgment calls".
- [D] Kiro and spec-kit both make their gates optional by risk and familiarity. [U] No source
  measures small steps, human checkpoints or a process file as such; the numbers that exist
  are from 2023 and 2024 models, read from abstracts.

## 4. The interview, played through five times

The draft: 6 questions on code standards and 6 on process, lettered options with one
recommended, "skip" and "skip all", inference from the brief first, every standard written with
the tool that enforces it or the word "text". One Sonnet agent per founder played both sides.

| Founder | Minutes | Free-text answers | Against today's templates |
|---|---|---|---|
| A programmer who says "skip all" | 1 | 0 | the same, slightly heavier |
| A physiotherapist, never programmed | 14 | 2, and 2 "I don't know" | modestly better |
| A senior engineer, real money, two colleagues | 17 | 5 of 12 | better, through free text |
| A solo developer, messy live codebase | 35 | 4 of 12 | narrowly better; check starts red |
| An engineer on a client's data, four weeks | 14 | 3 of 12 | slightly better; two parts worse |

What failed, and in how many of the five runs:

- [D] **Fixed defaults were wrong for the project** (5 of 5). The default risk was "real users
  would notice" for a tool with no users, for health data and for real money.
- [D] **What mattered most was never asked** (5 of 5): a dry run before moving files; patient
  privacy; who else may approve; how changes reach live customers; what data may leave the
  machine. It reached the files through the one free-text question, or not at all.
- [D] **Questions the brief had already answered** (4 of 5), which annoyed the expert.
- [D] **Lettered options did not contain the answer** (3 of 5): types in Go, tests against a
  real database, tests on part of the code only.
- [D] **Jargon** (3 of 5): "fail loudly" was read as patients seeing errors and as a payment
  webhook crashing.
- [D] **"Skip all" was not defined** for two questions and came out longer than the template.
- [D] The questions that did work in most runs: what a mistake costs, what only the founder
  can judge, what must never happen without his word, and the open question.
- [D] The expert stated 10 wants; 9 landed, nearly all through the open question.

## 5. A different shape for the interview

[I] From section 4, the session's reading:

1. **Propose, then ask.** Read the brief and the repo. Write both files as a proposal. Show
   first a list "What I assumed" (tools chosen, risk read from the brief, what was left to
   text). Ask only where the brief is silent. "Skip" then means: accept the proposal.
2. **Code questions are mostly not questions.** Tools, strictness and test style are set from
   the stack and shown. One question replaces them: which values or rules must never be wrong
   here (money, time, units, identifiers, a definition someone else owns)?
3. **The questions kept are about risk and judgment**: what a mistake touches (nothing, other
   people, your own files or data, money or safety), and where in the project that applies;
   who judges that a result is right, the founder or someone named; who may approve; what must
   never happen, as a list to edit drawn from what the project can actually do.
4. **Plain words**, with the effect of each option in half a line, and the time it will take
   said at the start.
5. **A last step**: "what is missing that would hurt most?", and every answer that fits no
   option is written into the files and shown back.
6. **Asked later, not at setup**: after the third session, "what did an agent get wrong twice?"
   Each answer becomes a rule with its reason, and a check where one can be scripted.
7. **Always written**: the check command; "where the code and this file disagree, say so and
   follow the code"; a report pastes the command and its output; "agreed" approves only the
   step just named.

## 6. Limits of ARC the simulations exposed

- [D] **Code that already fails its checks.** ARC's adoption steps say to fix what the new
  checks find, and the process forbids excluding files for a green run. A founder with live
  customers and five hours a week gets a red check on day one. Missing: a recorded baseline
  that fails only when the counts get worse.
- [D] **One founder is the only approver.** "The founder" is in the templates; a team of three
  has no place to say who else may approve, and the machine lock means nothing across laptops.
- [D] **One weight per project.** Payments want a heavy process and the rest a light one.
- [D] **No place for what data an agent may see**, or for a third person who judges
  correctness (a client). This is where the morning's study of Palantir's Ontology meets this
  one: "which values must never be wrong" and "who defines what the words mean" are the
  domain file's first two questions.

## 7. What could be tried on the second project

Nothing here is proposed; each line names its scope as it would stand in a proposal.

1. Start the project with the shape in section 5, run by hand, and record: the founder's
   minutes, what the proposal assumed wrongly, what he added in free text. Scope: every project.
2. Three always-written lines for the PROCESS template (the stale-file line, the pasted output,
   "agreed approves only the step named"). Scope: every project. The third is already this
   project's own rule; here it cost three overreaches.
3. The baseline for existing code. Scope: some projects (those adopted with code). No evidence
   yet from a real one.
4. Left alone: a longer starting set of code standards. Nothing here shows a fault it would fix.

## Limits

- The simulations are one model playing both sides, once per founder. They show where a
  script breaks, not how a real person answers. The founders were written by the session.
- The classes in section 2 are one agent's, unchecked; four items could move between classes.
- The session opened the evidence lines of the two web reports for the claims quoted here and
  re-ran the quote check on both (71 and 77 quotes, 0 failed). It did not read the papers.
- Four papers were read as abstracts only; several 2026 papers are single-author preprints.
- No second reader. The Claude Code `/init` flow was read about, not run.
