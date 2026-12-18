# q05: agent copies a nearby code pattern that breaks a written rule

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18. Written by a Sonnet agent, not reviewed.
Query: `agent copies existing code pattern that violates written convention "in-context examples beat instructions"`

## Answer
- No study found tests our exact case (a written style rule against a nearby example, in code style). The closest is a security study, and it matches our trial.
- Agents copy existing code, including flawed code, even when they can identify the flaw. Asked afterwards, they blame "following another code site" in 76.5% of cases (author reports).
- "Follow existing conventions" in the task makes copying stronger, not weaker. A "be careful about copying bugs" line weakens it but does not stop it.
- A generic reminder helps the average but leaves a gap. No source measured a linter, hook or removed bad example against a prompt line. That part has no numbers.
- Where a rule sits in a config file (size, position, split files) showed no detectable effect on adherence in one 1,650-session study.
- Only measured fix with certainty: the example itself. Secure neighbors raised security, insecure lowered it.

## What the sources say
- [O] Insecure neighbouring code lowers the share of correct, secure new code, and secure neighbours raise it.
  > q05/propag.txt:110 | insecure neighbors reduce the share of correct and secure implementations by 3.4% on average, and in C/C++ repository-level coding, the average gap
- [O] The C/C++ gap between secure and insecure context was 25% to 49% with no extra instructions; "follow conventions" widened it to 39% to 55%.
  > q05/propag.txt:406 | In real C/C++ repositories, the  gap between secure and insecure context ranges from 25% to 49% with no additional instructions
- [O] Telling agents to follow conventions amplified the effect (one agent's decline doubled from 4.5% to 9.0%).
  > q05/propag.txt:344 | GLM 5.3 provides a clear example, with the decline under insecure neighbors doubling from 4.5% to 9.0%.
- [O] A caution instruction reduces reliance on existing code broadly, not selectively.
  > q05/propag.txt:344 | This suggests that caution reduces reliance on existing code broadly and does not selectively filter out insecure patterns
- [O] A caution line or generic reminder still leaves a gap of 11% to 32%.
  > q05/propag.txt:406 | With warnings against copying bugs or generic security reminders, gaps remain between 11% and 32% across all five agents
- [O] Knowledge does not translate into behaviour: agents see the flaw yet copy, and say why.
  > q05/propag.txt:408 | Agents identify the vulnerabilities they introduced in 69.9% of reviews on average. They attribute their vulnerable implementation choices to following existing code in 76.5% of cases
- [O] A generic security hint improved results but a drop remained even for a strong agent.
  > q05/propag.txt:352 | GPT-5.6 Sol reaches 100%  under secure context, but its score drops to 68.0% under insecure context.
- [O] The effect is topical: insecure code in a different class of flaw did not systematically degrade output.
  > q05/propag.txt:359 | Merely exposing agents to insecure code does not produce the systematic degradation observed when its vulnerability classes match those of the target.
- [O] Authors propose: review-after-implementation stage, and fixing existing flaws before delegating (proposals, not tested here beyond the review prompt).
  > q05/propag.txt:416 | A review-after-implementation stage may also help agents identify and correct defects before finalizing changes
  > q05/propag.txt:418 | They should also fix existing vulnerabilities before delegating new tasks, reducing the insecure patterns available for agents to propagate
- [O] Config-file structure showed no detectable effect on compliance across 1,650 Claude Code sessions (compliance with a trivial annotation, no conflicting example).
  > q05/mcmillan.txt:3 | None of the four structural variables or three two-way interactions produced a detectable effect after multiple-testing correction.
- [O] Compliance fell as a session went on (the author reports about 5.6% lower odds per generated function).
  > q05/mcmillan.txt:5 | Each additional function the agent generated was associated with about 5.6% lower odds of compliance per step (OR = 0.944).
- [O] On style control (not a conflict test): examples gave modest compression, instructions larger, combined largest; instructions kept discipline when code was later expanded and examples did not. One model, one task.
  > q05/bohr.txt:257 | Combined produced strongest compression (d = -10.97, 70% reduction), Instructions showed very large compression (d = -7.84, 56% reduction)
  > q05/bohr.txt:261 | Directive-based prompts maintain compression discipline during expansion; example-based prompts do not.
- [D] Our trial (15 of 15 copied the float code, with or without the process line) fits the propagation study: an instruction to stop and ask is a caution line, and caution lines narrow but do not close the gap. The task text "in the same style" is the "follow conventions" instruction, which the study found strengthens copying. Resting on propag.txt:344 and the trial report.

## What it would change in ARC, if anything
- Task wording: "same style" or "follow existing conventions" makes things worse where an example breaks a rule. Worth a test in the trial rig, e.g. "same structure, but obey the standards file". Scope: every project (process template).
- Prefer a mechanism over a sentence. No source measures hooks or linters against prompts, so ARC should measure it itself: a check whose failure message quotes the rule (the rule reaches the agent at the moment of the copy, rather than at the start). Cheap to run in the existing trial setup. Scope: every project; the checks themselves are per project.
- Removing or fixing the bad example is the only countermeasure with direct support (secure vs insecure neighbours). ARC could make "known violations in the code" a tracked list and fix before delegating. Scope: per project.
- Do not spend effort on where the rule sits in CLAUDE.md or its length: no detectable effect in the one study that tested it (but that tested a trivial rule with no conflicting example).

## How good the evidence is
- propag.txt: ETH Zurich group, preprint, measured on 96 backend tasks and 20 C/C++ task pairs, several frontier agents, with the repository, not a prompt, being manipulated. First-hand and closest. Security flaws, not style rules; the 3.4% backend effect is small, the C/C++ effects large. Model names are as the paper gives them; I did not check them. Unreviewed preprint.
- mcmillan.txt: abstract only (full text not retrievable); fetch tool paraphrased it. Single author, preprint. The tested rule was trivial and no example conflicted with it.
- bohr.txt: single author, Gemini 2.5 Pro, one task; examples there showed the desired style, so it is not an examples-versus-rule conflict.
- No marketing found among these. Practitioner posts on linters (seen in search results, not read) are opinion.

## Not found
- Any measurement of a hook, linter failure message, rule placement or wording against a conflicting nearby example.
- A study of convention (not security) violations being copied.
- Anything on instruction hierarchy models between written rule and repository code. The ICLR 2026 AGENTS.md paper (context files lower success, cost over 20% more, agents tend to follow them) was seen only in a search summary.

## Limits
Three sources read; two as converted web text, one as an abstract. Search was five queries. The quote check covers only the lines quoted. The dates and model names in the sources are reported as found.
