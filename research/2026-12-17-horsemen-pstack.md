# pstack topic · 2026-12-17

Date: 2026-12-17 · Topic: pstack · Snapshot: cursor-plugins 21fd23b108e61ccfbc99f48a07a3168dbec8e052
(folder `pstack/`, plugin version 0.15.51), ARC v0.3 working copy · written by: sonnet · reviewed by: opus · resolved 2026-12-17

Paths are relative to `research/local/horsemen/src/`. `pstack/` means `cursor-plugins/pstack/`.

## Summary

pstack is a pack of about 60 skills, 22 playbooks and 2 agents by Lauren Tan (poteto), built for
Cursor and copied for Claude Code. One entry skill, `poteto-mode`, matches a request to a
playbook and copies its steps into a todo list.

1. The entry point is prose, not code. No script routes a task: the model picks a playbook by
   its title and copies the steps into the todo tool. Delegates are made to follow the same
   rules by one line: every started agent must read `worker.md` first. No evidence in the
   snapshot shows that this raises compliance (section 1).
2. ARC's mode table names outputs and gives almost no steps. pstack's playbooks are the
   opposite: a bug fix is six numbered steps and a fixed reply. ARC has no numbered bug-fix
   procedure but has two of its rules, and a step order for Build (section 1).
3. The pack says "encode lessons in structure" and does it for its tooling: a log script that
   cleans cells, a worktree audit script, a PR watcher with tests, a generated Claude Code copy
   that CI rejects when stale, a docs checker. CI runs the generated-copy check but, by my
   search, not the docs checker or the watcher's tests. Its behavior rules (principles, playbooks,
   autonomy) are prose with no check found. The pack's own em-dash rule is broken by its own
   files (section 2).
4. `correct` ranks fixes: architecture, types, a lint whose error names the fix, a test, docs
   last; each new check must fail on a real past mistake; a table pairs each rule with its
   enforcer. `no-prose` deletes what code can enforce, then prunes the rest by a 3-condition
   blinded ablation with a prune rule written first. No result of either is in the snapshot
   (section 2).
5. Self-improvement passes a person or a PR: `reflect` waits for approval and edits only a
   local copy; `automate-me` opens a PR. `correct` and `no-prose` name no approval. How changes
   to pstack itself are approved is unknown (section 3).
6. Proof means the real artifact, a repeatable run, and a verdict from an agent that did not
   write the code. `interrogate` keeps a finding only if rerunning its command shows the
   failure. Panels default to two Claude seats and one Gemini seat. In Claude Code the Gemini
   seat runs on the session model, so a panel there may have one vendor (section 4).
7. "Never block on the human" is a hard default for reversible work. Stops: irreversible
   actions, product direction and a few named gates. The README says "i don't believe in
   planning", yet a plan playbook exists and waits for the operator's go. Unattended safety
   rests on a checkable finish condition, a decision log, a cross-vendor audit and fresh
   verifiers (section 5).
8. Delegation: `guard-the-context-window` is one bullet; `swarm` and `arena` are precise about
   phases and report words. Both briefs carry pointers, a model and a done condition; ARC adds
   a budget in minutes and what happens at it, pstack says only "set turn budgets". Follow-ups
   go to a fresh agent in pstack and are resumed in ARC (section 6).
9. Strongest idea for ARC: the `correct` ladder plus a rule table that records what enforces
   each rule. The author reports daily use and measures nothing in this snapshot (section 7).

## 1. The entry point

### Routing

- [O] The mode skill picks a playbook by the task and copies its steps into the todo tool first.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:108 | Copy its steps into the todolist tool first.
  > cursor-plugins/pstack/README.md:99 | opens a todo list whose first items are its steps, copied in verbatim.
- [O] Large work, unattended work or a task with no playbook goes to `figure-it-out`.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:108 | Large, cross-cutting, or unattended work, or a task no playbook fits, routes to the **figure-it-out** skill.
- [D] No code does the matching. The only scripts in `poteto-mode` are `bootstrap.ts`,
  `worktree-audit.sh` and `watch-pr/`, and none reads the request (`ls skills/poteto-mode/scripts`).
  The 22 names are a bare list (SKILL.md:110), so routing is the model's reading of the request.
- [O] The guide teaches users to give routing signals in the prompt.
  > cursor-plugins/pstack/docs/guide/02-poteto-mode.md:111 | "new task" tells `/poteto-mode` to re-match rather than continue the prior playbook.
  > cursor-plugins/pstack/docs/guide/02-poteto-mode.md:143 | **Pitfall:** don't enumerate skills in your prompt

### What makes the agent follow the steps

- [O] Device 1, the todo list (above). In Claude Code, without a todo tool, the list is kept in
  the reply.
  > cursor-plugins/pstack/docs/harness/claude-code.md:11 | Otherwise keep the list in your reply and update it at each phase.
- [O] Device 2, the reply must name the principle and the decision it changed, citing only
  principles the agent read this session.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:15 | Cite only principles whose leaf SKILL.md you read this session.
- [O] Device 3, a custom mode keeps the skill in context on every turn; plain enter attaches
  it to one message only.
  > cursor-plugins/pstack/README.md:105 | it stays in context every turn until you exit the mode.
- [O] Device 4, the wrapper agent. Delegates are `poteto-agent`, which must read `SKILL.md` in
  full first; a general agent "skips that read and drifts".
  > cursor-plugins/pstack/agents/poteto-agent.md:3 | Substituting `generalPurpose` skips that read and drifts.
- [O] Device 5, one kickoff line. Every started agent reads `worker.md` first, because the
  rules are in skills that load only from a slash command.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:20 | The operator's rules live in skills that only load from a slash command, so they reach another agent no other way.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:4 | disable-model-invocation: true
- [U] Whether any device raises compliance. The snapshot has no measurement, test run or
  transcript, and holds the newest commit only.

### Anatomy: bug fix (`playbooks/bug-fix.md`)

- [O] The lead plans, reviews and verifies; investigation and the fix are delegated.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:3 | **You own this task. Plan, review, verify.** Delegate investigation and the fix to subagents, stay in the lead.
- [O] Rule before the steps: nothing ships without runtime evidence.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:5 | Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship.
- [O] Step 1, reproduce it yourself; ask the user only for a stated reason.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:7 | Reproduce it yourself on the matching surface via the control skill
- [O] Step 2, binary-search the cause with runtime evidence, using `why` for history.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:8 | Binary-search the cause.
- [O] Step 4, verify on the same surface; inconclusive is not a pass.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:10 | "Inconclusive" or wrong-surface is not a pass. Flag it.
- [O] Step 5, the failing repro is committed before the fix when a cheap test path exists.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:11 | Stage the commits so the failing repro lands before the fix in git history.
- [O] Reply: what was broken, root cause, fix, how verified.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/bug-fix.md:15 | **Reply:** what was broken, root cause, fix, how you verified.

### Anatomy: autonomous run (`playbooks/autonomous-run.md`)

- [O] Header: the agent owns the exit condition.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:3 | **You own the exit condition. Define done, then drive to it without stopping.**
- [O] Step 1, the exit condition is a checkable predicate stated before iteration one.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:5 | State the exit condition as a checkable predicate before the first iteration
- [O] Step 3, smallest change, verify against the predicate, commit if it advanced, else discard.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:7 | verifies it against the predicate, commits if it advanced, discards changes that didn't help.
- [O] Step 4, side problems that serve the goal are the agent's, in their own PR; the human
  hears only of irreversible actions, product calls or a dead end.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:9 | Do not park reversible work for the human or use `AskQuestion`.
- [O] Step 5, a decision-log row per iteration. Step 6, a plateau means pivot; the predicate is
  never relaxed.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:10 | Checkpoint every iteration via the **show-me-your-work** skill
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autonomous-run.md:11 | never relax the predicate to declare victory.

### Set against ARC

- [O] ARC's mode table maps the founder's words to a mode and an output.
  > arc/ARC.md:174 | | "Let's brainstorm X" | Discuss | Ideas into the agent's NOTES or as dated notes in the roadmap |
- [O] ARC does give an ordered sequence for Build.
  > arc/ARC.md:193 | For each phase: build it with tests, check every agent criterion and fix what fails, tick them
- [O] The only ARC mode row that covers a fix is Quick change.
  > arc/ARC.md:178 | | "Fix X", "change X" | Quick change | A small change outside the plan, checked and committed |
- [O] ARC has two rules that sit inside a bug-fix procedure: no blind fix of a fault that
  cannot be shown, and verification through the app path.
  > arc/ARC.md:353 | A fault the run cannot make show is reported as that, not fixed
  > arc/ARC.md:418 | Work the founder will meet in the app is driven through the app path (layer 0) before it is reported done.
- [D] ARC has no numbered bug-fix procedure: I searched `arc/ARC.md` for "repro", "root cause"
  and "failing test" and found no match. What it lacks, against the playbook, is binary search
  of causes and the failing repro landing before the fix.
- [I] pstack puts the method of each task kind in a playbook and forces evidence into the
  reply; ARC puts method at mode level and in the Build report (ARC.md:196-200). Rests on the
  quotes above. The snapshot does not show whether step lists help more than they constrain.

## 2. Rules as structure

### Turned into something other than prose

- [O] The principle that states the habit.
  > cursor-plugins/pstack/skills/principle-encode-lessons-in-structure/SKILL.md:11 | **Corollary:** If the fix is structural, only use the structural fix. The instruction is the symptom.
- [O] A script cleans decision-log cells so a spreadsheet cannot run them as formulas.
  > cursor-plugins/pstack/skills/show-me-your-work/scripts/log.sh:26 | # Strip tabs/newlines/CR so cells stay on one line, and prefix any cell
- [O] A read-only audit script classifies worktrees; the playbook requires paths from
  `git worktree list` because hand-typed paths missed one.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/worktree-cleanup.md:3 | It reads paths from `git worktree list`, never hand-typed
- [O] Model choices are a generated always-applied rule, written by a skill, with a version line.
  > cursor-plugins/pstack/skills/setup-pstack/SKILL.md:48 | Overwrite the whole file so re-runs stay idempotent.
- [O] The Claude Code copy is generated, and CI rejects a stale one.
  > cursor-plugins/pstack/README.md:32 | ci fails while the generated copy is out of date.
  > cursor-plugins/.github/workflows/validate-plugins.yml:35 | run: node scripts/generate-pstack-harness-trees.mjs --check
  > cursor-plugins/.github/workflows/validate-plugins.yml:38 | run: node --disable-warning=ExperimentalWarning --test pstack/skills/*/scripts/test/*.test.ts
- [O] A docs checker fails when README and guide drift from the tree (counts, commands, links).
  > cursor-plugins/scripts/check-pstack-docs.mjs:3 | Lists pstack's skills, playbooks, and agents from the tree
- [D] CI runs neither the docs checker nor the watcher's tests. `grep -rln check-pstack-docs`
  over `cursor-plugins/` finds no caller, and `ls pstack/skills/*/scripts/test` lists only
  `statechart`, while the watcher's tests sit in `poteto-mode/scripts/watch-pr/`, outside the
  glob in the line 38 quote above. CI runs the harness-tree check and the statechart tests.

### What stayed prose

- [O] The PR body limit is a sentence in the worker file.
  > cursor-plugins/pstack/skills/poteto-mode/worker.md:10 | PR body: 40 lines at most, with these `##` headings in this order, empty ones dropped
- [D] The 24 principles, the 22 playbooks, the autonomy rules and the reply rules, such as that
  limit, have no check that I found in `pstack/`, `scripts/` or the workflows; nothing counts lines.
- [O] `unslop` bans em dashes, and a pack skill uses one.
  > cursor-plugins/pstack/skills/unslop/SKILL.md:21 | 13. No em dashes, en dashes, or hyphens used as dashes
  > cursor-plugins/pstack/skills/maintain-verification-skill/SKILL.md:15 | **clean** — every feature got source and live coverage
- [D] So that rule is not enforced on the pack's own files: 13 lines of `skills/*/SKILL.md`
  contain an em dash (`grep -rn "—" skills/*/SKILL.md`).
- [I] The author applies "structure" to tools, build and docs of the pack, and prose to agent
  behavior. Rests on the two lists above.

### `correct`, exactly

- [O] Purpose: change the repo so the next agent cannot repeat the mistake.
  > cursor-plugins/pstack/skills/correct/SKILL.md:9 | Change the repo so the next agent can't make them.
- [O] Step 1, find mistake classes from commits, reverts, review comments and workaround
  comments; a class counts once it has happened twice.
  > cursor-plugins/pstack/skills/correct/SKILL.md:15 | A class counts once it has happened twice.
- [O] Step 2, the order of preference, highest first.
  > cursor-plugins/pstack/skills/correct/SKILL.md:19 | 1. **Eliminate it with architecture.**
  > cursor-plugins/pstack/skills/correct/SKILL.md:20 | 2. **Enforce it with types so the bad state can't be written.**
  > cursor-plugins/pstack/skills/correct/SKILL.md:21 | 3. **Test the behavior.**
  > cursor-plugins/pstack/skills/correct/SKILL.md:22 | 4. **Write docs or agent rules last, only for judgment calls.**
- [O] Step 3, fix the most frequent classes now, one commit each, and prove each new check fails
  on a real past mistake.
  > cursor-plugins/pstack/skills/correct/SKILL.md:26 | Prove each new check fails on a real past mistake.
- [O] Step 4, a table pairs each rule with its enforcer; an unenforced repeated rule is fixed at
  the highest level in the same change; rules are dropped when the mistake cannot happen.
  > cursor-plugins/pstack/skills/correct/SKILL.md:30 | If the rule was already there and nothing enforces it, that's a repeat, so fix it at the highest level in the same change.

### `no-prose`, exactly

- [O] Step 2, delete claims code already enforces; convert enforceable claims to a check,
  prove it fails on a real violation, then delete the prose; keep operational and security
  guardrails until real enforcing code passes.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:22 | Verify each new check fails on a real violation, then delete the replaced prose completely.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:23 | Keep operational, risk, and policy guardrails until real enforcing code exists and passes verification.
- [O] Step 3, "blinded ablation" is run as follows. The prune rule is fixed before any run.
  Three fresh replicates per condition: A full instructions and skills, B domain-only, C minimal
  root file only. Raw transcripts are audited for files really opened and for leaks.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:33 | Pre-register the prune rule before running any arm.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:35 | Condition C has minimal root instructions only, with zero skills and zero extra docs.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:38 | Audit every run's raw transcript for actual file opens and leaks.
- [O] Grading is blind: diffs and artifacts only, branch names and SHAs stripped, automated
  probes plus a judge from another vendor with order counterbalanced.
  > cursor-plugins/pstack/skills/no-prose/SKILL.md:39 | Score with automated probe tests plus a separate judge model from another vendor, counterbalancing order for pairwise comparisons.
- [O] The blinding is defined in the Eval playbook: no words like eval, judge or candidate in
  anything the candidate sees, and the prompt reads as an organic user request.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/eval.md:7 | No `eval`, `test`, `judge`, `experiment`, `rubric`, `score`, `compare`, `benchmark`, `candidate`, or `arena`
- [D] `no-prose` names no approval step (4 numbered steps, none says to ask). Rests on a full read.
- [U] Whether this was done to pstack. The snapshot has no scorecard, log or result, and no
  history. Two facts fit pruning but do not prove it:
- [O] `unslop` keeps rule numbers stable and leaves gaps for removed rules.
  > cursor-plugins/pstack/skills/unslop/SKILL.md:11 | A removed rule leaves a gap.
- [O] A principle file can be a single bullet.
  > cursor-plugins/pstack/skills/principle-guard-the-context-window/SKILL.md:12 | - **Size phases and cap scope.** Limit files per phase, set turn budgets, account for mechanism costs.
- [I] Several principle files are one or two lines (for example `exhaust-the-design-space`),
  which reads as cut residue. History cannot confirm it.

## 3. Self-improvement

- [O] `reflect` mines the active transcript, keeps only lessons that last six months and route
  to a skill the session used, sends enforceable things to a backlog, and waits for approval.
  > cursor-plugins/pstack/skills/reflect/SKILL.md:15 | wait for approval before editing any skill.
  > cursor-plugins/pstack/skills/reflect/SKILL.md:13 | What a lint, script or check could enforce goes to the backlog, not into prose.
- [O] It edits a copy, never the installed plugin, and never opens a PR.
  > cursor-plugins/pstack/skills/reflect/SKILL.md:17 | Never open a PR or push.
- [O] `automate-me` mines the workspace's transcripts in slices and needs a pattern in two or
  more; it asks the user, then opens a PR from a worktree.
  > cursor-plugins/pstack/skills/automate-me/SKILL.md:40 | Patterns seen in 2+ slices are high-confidence. Lone signals are weak and usually get dropped.
  > cursor-plugins/pstack/skills/automate-me/SKILL.md:83 | Work in a worktree off main. Commit and open a PR. Don't push to main directly.
- [O] The Eval playbook freezes the design before the run and ends with a recommendation.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/eval.md:17 | Freeze the variants, tasks, grading checks, exclusion rule, and promote threshold before running.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/eval.md:25 | a recommendation for whether to promote, trim, or reject the variant.
- [D] Every route from a session to a skill change passes a person or a PR (`reflect`
  approval, `automate-me` PR, authoring PR, eval recommendation). `correct` and `no-prose`
  change the repo or docs and name no approval step.
- [O] The folder carries a version number and no changelog or review record.
  > cursor-plugins/pstack/plugin.json:3 | "version": "0.15.51",
- [U] Who approves a change to pstack itself, and whether these loops changed it.

### Set against ARC

- [O] ARC's route: agents propose, the founder approves, a decision file records it.
  > arc/ARC.md:223 | Agents propose changes to this file or `CODE_STANDARDS.md`; the founder approves.
  > arc/ARC.md:20 | Agents can propose changes to the constitution, never apply them alone.
- [O] ARC's evidence for a change comes from counted reviews, ends in a dated founder
  approval, and versions list the proposals they applied.
  > arc/proposals/P-002-asked-and-done-is-counted-not-estimated.md:4 | "asked and done" was 4 in 17 of 20 Sonnet reviews of ten very different
  > arc/proposals/P-002-asked-and-done-is-counted-not-estimated.md:2 | applied in reviewer v0.2 (approved by the founder 2026-11-15)
  > arc/CHANGELOG.md:3 | One entry per published version, newest first. Each entry links the proposals it applied.
- [I] The fair comparison is with pstack's eval playbook and `reflect`: ARC's evidence is
  counts from reviewed sessions plus a dated approval; pstack's eval adds a control arm,
  blinding and replicates. Neither snapshot shows a before/after test of an approved change.
  Rests on the quotes above and section 3.
- [I] `reflect` is close to ARC's route in shape (accepted, rejected, approval before edit).
  Differences: its output is an edit to a user's copy, not a published version, and it has a
  Backlog for what a check could enforce. I searched `arc/ARC.md` for "backlog" and "enforce"
  as a bucket for rules to become checks and found none, only "backlog ideas" in NOTES
  (ARC.md:436).
- [I] `correct` commits without a named approval. In ARC's terms its lints and code changes are
  ordinary work and only the rule table is a rule change; the skill does not make that split.

## 4. Verification

### What counts as proof

- [O] `prove-it-works`: the real thing, not a proxy.
  > cursor-plugins/pstack/skills/principle-prove-it-works/SKILL.md:9 | Proxies (file mtimes, self-reports, cached output, "it compiles") do not count.
- [O] A verdict counts only from an agent that did not write the code; green CI is not one.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/shipping.md:5 | Only a verdict from an agent that did not write the code counts, because an author checks what it meant to build.
- [O] A verdict covers a patch; `git patch-id` decides if it survives a rebase.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/shipping.md:7 | Compare `git patch-id` at the verdict SHA with the current head before trusting an older verdict.
- [O] `blast-radius` grades confidence on five levels and calls a convincing writeup worthless.
  > cursor-plugins/pstack/skills/blast-radius/SKILL.md:22 | 1. You said so. Worthless on its own.
  > cursor-plugins/pstack/skills/blast-radius/SKILL.md:26 | 4. You ran it. A script or test that calls the real code and fails loud if you're wrong.
  > cursor-plugins/pstack/skills/blast-radius/SKILL.md:17 | A blast-radius writeup that sounds right is worthless.
- [O] `explain-the-number`: name the limiter from a profile, not from reading code.
  > cursor-plugins/pstack/skills/principle-explain-the-number/SKILL.md:10 | **Ask "why not double?"** Name the resource or code path that bounds the result, from a profile or counters taken during a run.
- [O] Verdict words for a measured number, with run count, range and limiter.
  > cursor-plugins/pstack/docs/guide/06-verify-and-ship.md:49 | The verdict comes back as faster, slower, no measurable difference, or inconclusive, with the run count, range, and limiter.
- [O] A generated verification skill must be run once end to end.
  > cursor-plugins/pstack/skills/create-verification-skill/SKILL.md:40 | A generated skill that was never executed is a draft, not a deliverable.
- [O] The formal-verification skill asks for a property seen failing; the verification
  generator asks for one working end-to-end run, not a failure.
  > cursor-plugins/pstack/skills/create-formal-verification-skill/SKILL.md:24 | Show each property failing on a broken variant of the code it guards
- [D] "The check must fail once on a broken case" appears in `correct`, `no-prose` and the
  formal skill. Rests on the quotes in sections 2 and 4.

### `interrogate`

- [O] A finding survives only when a run proves it; fixes are not applied.
  > cursor-plugins/pstack/skills/interrogate/SKILL.md:9 | A finding survives only when a run proves it. Report the findings. Do not apply fixes.
- [O] Adversaries give the command, its output and the output the intent requires, and leave out
  anything they did not run, including style and naming.
  > cursor-plugins/pstack/skills/interrogate/SKILL.md:19 | Leave out anything you did not run.
- [O] The lead reruns each command and keeps a finding only if the output shows a failure that
  breaks the intent; the report lists what each adversary dropped, so the human can override.
  > cursor-plugins/pstack/skills/interrogate/SKILL.md:23 | Keep a finding when the output shows the failure and the failure breaks the intent. Drop the rest.
  > cursor-plugins/pstack/skills/interrogate/SKILL.md:31 | **Dropped**: for each adversary, the count of dropped findings and why.

### Multi-model panels and model assignment

- [O] Defaults: panels get three seats, one per family.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:92 | Diverse review and design panels: one runner each on `claude-fable-5-2-high`, `claude-opus-5-5-high-fast`, and `gemini-4-neon-xhigh`.
- [O] Three assignment rules: the strongest model only by name or after two failed runs;
  verification always on the workers' model; a second opinion means another vendor.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:94 | It runs outside a panel only when the user named it for this task or two Opus 5.5 xhigh runs of the same brief failed its check.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:96 | Verification always runs on the `swarm workers` model
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:98 | A second opinion is the same prompt on another vendor's model.
- [I] These bear on ARC's "Which model" rule (ARC.md:375-379): ARC picks a model by how
  demanding the step is; pstack adds a vendor rule and a fixed model for verification.
- [O] Roles are lines in an always-applied rule; a role with no line keeps its default.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:88 | A role with no line keeps its default.
- [O] `arena`: candidates see only the task; the rubric is the picker's tool; one judge from
  another vendor scores them; disagreement signals bias or a vague rubric; the lead grafts.
  > cursor-plugins/pstack/skills/arena/SKILL.md:16 | Candidates only see the task.
  > cursor-plugins/pstack/skills/arena/SKILL.md:28 | The judge is never from the parent's vendor, and Fable counts as Claude for that check
  > cursor-plugins/pstack/skills/arena/SKILL.md:32 | Disagreement means one of you is biased or the rubric was ambiguous.
- [O] The vendor check admits it may not run.
  > cursor-plugins/pstack/skills/arena/SKILL.md:28 | If you do not know the parent's model, use the first real slug and say that the vendor check did not run.
- [O] In Claude Code a non-Claude slug runs on the session model.
  > cursor-plugins/pstack/docs/harness/claude-code.md:36 | Omit `model` so the agent runs on the session model, and say so.
  > cursor-plugins/pstack/docs/harness/claude-code.md:46 | and `gemini-4-neon-xhigh` is `inherit-parent`.
- [O] An `inherit-parent` entry never judges, and the judge may be skipped.
  > cursor-plugins/pstack/skills/setup-pstack/SKILL.md:40 | An `inherit-parent` or `auto` value never judges.
  > cursor-plugins/pstack/skills/arena/SKILL.md:28 | or skip the judge, and say so.
- [D] On Claude Code with a Claude session the three default panel seats are one vendor, and the
  default cross-judge is skipped: Opus is excluded under a Claude parent, and the Gemini entry
  maps to `inherit-parent`, which never judges. If the parent's model is unknown, the first
  slug judges and the vendor check is reported as not run. Rests on the quotes above.
- [O] A finished run is reviewed by a model of another vendor, and the reply ends with an
  "Attention" section naming the reviewer.
  > cursor-plugins/pstack/skills/show-me-your-work/SKILL.md:67 | spawn a subagent on another vendor's model than the one that did the work. Self-review is not a substitute.

## 5. The human

### What the files say

- [O] The case: the human supervises afterward, code is reversible, a wrong choice costs less
  than blocking.
  > cursor-plugins/pstack/skills/principle-never-block-on-the-human/SKILL.md:9 | Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.
- [O] The rule: do X, explain, do not ask.
  > cursor-plugins/pstack/skills/principle-never-block-on-the-human/SKILL.md:11 | Don't ask "should I do X?" Do X, explain why.
- [O] The stated exceptions in the principle.
  > cursor-plugins/pstack/skills/principle-never-block-on-the-human/SKILL.md:13 | Irreversible actions (force-push, delete production data, send external messages) still require confirmation.
  > cursor-plugins/pstack/skills/principle-never-block-on-the-human/SKILL.md:15 | Product direction comes from the human. Execution should not block.
- [O] `poteto-mode` names the pauses.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:78 | **Always pause** for irreversible writes: force-push to shared branches, deploys, data deletion, customer messages.
- [O] The worker file is stricter: no question tool at all.
  > cursor-plugins/pstack/skills/poteto-mode/worker.md:7 | Never call a tool that shows a person a question. Make any choice you can undo, then say what you chose and why.
- [O] "Going to bed" language is a session override.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:80 | "Don't stop" / "going to bed" / "run until done" / "be fully autonomous" → keep going.

### Against planning, and where plans survive

- [O] The author's position.
  > cursor-plugins/pstack/README.md:273 | i don't believe in planning. the best spec is code.
- [O] The guide's reason, and "no planning skill, on purpose".
  > cursor-plugins/pstack/docs/guide/04-design.md:5 | The two most common design mistakes are taking the agent's first design and polishing a plan that no code has tested.
  > cursor-plugins/pstack/docs/guide/04-design.md:97 | pstack has no planning skill, on purpose.
- [O] Yet a plan playbook exists; the plan is the deliverable and execution waits for a go.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md:9 | Hand back the plan path and stop. Execution starts on the operator's explicit go.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md:8 | A PR that changes an interaction waits for the operator's review before merge.
- [O] `figure-it-out` allows a checkpoint for long runs.
  > cursor-plugins/pstack/skills/figure-it-out/SKILL.md:23 | but a multi-hour run earns one checkpoint.
- [O] Other named stops: babysit never merges; the visual baseline is not edited.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/babysit.md:10 | Owner approval is a wait. Babysitting never authorizes merging.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/visual-parity.md:5 | If the baseline looks wrong, stop and ask, don't edit it.
- [I] The position is narrower than the slogan: no plan before evidence, plans for multi-PR
  work after a prototype, stops where a taste call or an irreversible step exists. Rests on the
  quotes of this subsection.

### How an unattended run is kept safe

- [O] Entry condition: four checks, and autonomy only after all hold.
  > cursor-plugins/pstack/docs/guide/07-overnight.md:16 | Make the loop autonomous only after all four hold. Until then, run it while you watch.
- [O] A handoff has a goal, a finish condition, permissions and an escape hatch.
  > cursor-plugins/pstack/docs/guide/07-overnight.md:20 | A good handoff has the goal, the finish condition, permissions, and an escape hatch.
- [O] Morning audit: a decision log plus a cross-family reviewer's attention list.
  > cursor-plugins/pstack/docs/guide/07-overnight.md:68 | it spawns a reviewer on a different model family to read the trail and the transcript
- [O] `autopilot-full`: green CI never authorizes a merge.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autopilot-full.md:17 | Green CI alone never authorizes a merge.
- [O] Loosening a gate needs a verifier's proof and the lead's own countersign.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autopilot-full.md:20 | needs a verifier's proof and then your fresh countersign, because the owner is the one who wants green.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/autopilot-full.md:20 | Never give or bypass an approval the forge enforces
- [O] `ketchup` catches the human up in plain words, calls listed with a pick and a risk.
  > cursor-plugins/pstack/skills/ketchup/SKILL.md:9 | Assume the user remembers their last message and nothing after it.
- [I] Safety is layered and most layers are checkable artifacts (predicate, log pointers,
  patch-id, side effects) rather than the model's report. The loosest point is the worker rule
  that forbids all questions; its guard is the short list of irreversible actions.

### Set against ARC

- [O] ARC lets the founder decide how far; Build never passes the stop.
  > arc/ARC.md:21 | Agents build what the prompt names and stop there
  > arc/ARC.md:194 | Never continue past the stop point.
- [O] Some criteria are the founder's alone; the founder is learning.
  > arc/ARC.md:188 | criteria only the founder can check, marked `**Founder:**`
  > arc/ARC.md:263 | The founder's learning diary.
- [O] ARC already allows a reasonable choice, recorded, when no rule is broken.
  > arc/ARC.md:206 | If a reasonable choice exists, make it, record a decision, and
- [I] pstack's default assumes a human who can judge the result afterward and revert it. ARC's
  stops assume a founder who is learning and wants to decide how far. Both stop for
  irreversible steps, and ARC already allows the pstack default inside a step (ARC.md:206).
  Whether the founder wants fewer stops is a founder question; the snapshot cannot answer it.
- [I] What fits a learning founder: `ketchup`'s plain-words catch-up with the calls listed, and
  `/why`/`/teach` for explaining choices. I read their descriptions only (guide 03), not the
  skill files for `teach`.

## 6. Delegation

- [O] `guard-the-context-window` is one bullet of method after one line of reason.
  > cursor-plugins/pstack/skills/principle-guard-the-context-window/SKILL.md:9 | **Why:** Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.
- [O] The practice is in the playbooks: bulk goes to a subagent, the main thread keeps the result.
  > cursor-plugins/pstack/skills/poteto-mode/playbooks/session-pickup.md:5 | Parse a long transcript in a subagent and keep the reduced timeline in the main thread
  > cursor-plugins/pstack/skills/recall/SKILL.md:19 | The raw transcripts stay in the subagents. The main thread gets only their findings.
- [O] How a delegate is briefed: first line is the `worker.md` read, then the goal and the task.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:20 | Keep the rest of the kickoff to the goal and the task
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:19 | Open each subagent brief, PR `## Why`, and final report with the goal.
- [O] `worker.md` sets the delegate's bar.
  > cursor-plugins/pstack/skills/poteto-mode/worker.md:4 | The bar in your kickoff is the whole bar. Add no check, gate, sign-off or review round above it.
  > cursor-plugins/pstack/skills/poteto-mode/worker.md:5 | With no bar stated, the change must be no worse than its base and pass its own tests.
- [O] `swarm` briefs stand alone and workers report `PASS`, `ISSUES` or `BLOCKED`.
  > cursor-plugins/pstack/skills/swarm/SKILL.md:31 | Every brief stands alone. Include the goal, scope, exact slice or race arm, how to verify, and what to report.
- [O] A result missing the SHAs and method is respawned once; a gap is not a pass.
  > cursor-plugins/pstack/skills/swarm/SKILL.md:37 | A gap does not count as a pass.
- [O] The generated Claude Code copy changes one line of `poteto-mode/SKILL.md` (an adapter
  pointer after the title); `worker.md` and `poteto-agent.md` are byte-identical (diff against
  `harness/pstack/claude-code/`). The adapter replaces the Cursor model slug with per-call fields.
  > cursor-plugins/pstack/docs/harness/claude-code.md:21 | Pass `model` and `effort` on every `Agent` call that spawns `pstack:poteto-agent`

### Set against ARC's "The task"

- [O] ARC's task carries what the run would otherwise have to guess.
  > arc/ARC.md:347 | **The task.** A run's task carries what the run would otherwise have to find or guess, and
- [O] It asks for a budget, a measured done, and files to read first.
  > arc/ARC.md:350 | - a budget, as one line `Budget: <n> minutes`: the manager's estimate of the run's working
  > arc/ARC.md:355 | - what done means, with numbers where the criterion is measured
  > arc/ARC.md:357 | - the files, docs and decisions to read first, by path, starting with `docs/team/RUNS.md`;
- [O] ARC also fixes the model per run and checks reports before passing them on.
  > arc/ARC.md:375 | **Which model.** A run started without a model runs on the manager's own.
  > arc/ARC.md:381 | **Before passing it on.** When a run reports, the manager checks before telling the founder:
- [O] pstack's briefing defaults also carry pointers and a model, and its delegation principle
  mentions turn budgets.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:88 | file pointers not inlined context, and an explicit model per role
  > cursor-plugins/pstack/skills/principle-guard-the-context-window/SKILL.md:12 | Limit files per phase, set turn budgets, account for mechanism costs.
- [D] Both briefs carry pointers, a model and a done condition. The one ARC item I found with
  no pstack counterpart is a budget in minutes with a rule for what happens at it; pstack says
  only "set turn budgets". pstack's is longer in what the delegate must prove (author is not
  verifier, patch-id, report words, a gap rule). I searched `playbooks/*.md` and `worker.md`
  for "budget", "minutes" and "timeout"; the only time notion is a stuck-after runtime
  (`autopilot-full.md:12`).
- [O] Fix rounds and retries: pstack gives them to a fresh agent and resumes only for costly
  state; ARC resumes a stopped run and does not restart it.
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:100 | Give a fix round, a follow-up, a retry, or the next queue item to a fresh subagent with the original brief
  > cursor-plugins/pstack/skills/poteto-mode/SKILL.md:100 | Resume an existing subagent only when the work needs state that lives in it and is costly to move
  > arc/ARC.md:341 | is resumed with a message to it that says where it stopped; it is not started again.
- [I] The two differ on fix rounds and retries, not on a run cut off mid-work, where pstack
  also resumes when the work lives in the agent (checkout, uncommitted changes). Rests on the quotes above.
- [O] Every ARC run is a role agent whose charter and CLAUDE.md load by themselves, and ARC
  keeps unchecked work apart from passed work.
  > arc/ARC.md:506 | CLAUDE.md and the charter load by themselves
  > arc/ARC.md:418 | How it verifies its work: tests, screenshots, commands, evals.
  > arc/ARC.md:18 | every log entry says what was *not* verified.
  > arc/ARC.md:385 | what it repeats from the run's report without checking, and what nobody has checked
- [I] So ARC has standing files every run reads first and reports unchecked work apart. What
  it lacks, as far as I searched, is one file shared by all delegates that caps the bar ("add
  no check above it") and bans question tools. I searched `arc/ARC.md` for "second opinion" and
  "another model": no match. ARC's manager checks reports itself, so the author-is-not-verifier
  rule may hold in effect.

## 7. The topic as a whole

- [I] Strongest idea: the `correct` ladder with a rule table of enforcers, and an unenforced
  repeated rule treated as a fault. It is cheap, works without the agent reading a file, has a
  built-in test (the check must fail on a past mistake), and ARC's Layer 0 has the machinery.
  Rests on section 2.
- [I] Second: the author is never the verifier, with a patch-based test for when a verdict
  still holds. Rests on section 4. Third, small: a short worker file read first by delegates.
- [O] The author's evidence is use, not results.
  > cursor-plugins/pstack/README.md:7 | these are the same skills i use every day to ship high quality code at Cursor.
- [D] Nothing in the snapshot measures pstack's effect: no table, count or eval result. The
  numbers present describe its parts (22 playbooks, 24 principles, a version). Rests on a grep of
  `README.md`, `docs` and `skills` for "measured", "faster" and "%", and a full read of the
  Eval playbook (a method, no results). The author reports daily use; that is unchecked.
- [U] Whether `/correct`, `/no-prose` or the eval playbook was run on pstack, and what it found.

### What it would cost ARC to try (rough; not recommendations)

- [O] ARC already holds the idea of enforceable rules in two places.
  > arc/ARC.md:228 | Short, numbered, each rule enforceable or checkable.
  > arc/ARC.md:136 | "deny": ["Bash(git commit --no-verify:*)"
- [I] Try 1, ladder and rule table. Touches Layer 1 "Rules" and `CODE_STANDARDS` (a table
  pairing each rule with its enforcer) and Layer 0 (lint messages that name the fix). Cost:
  one proposal plus finding mistakes seen twice. The proposal must say which scope it covers.
- [I] Try 2, step lists for common modes. Touches the Layer 1 "Modes" table (ARC.md:170-178)
  and "Building" (ARC.md:191-207), as a new file a run reads. Cost: 3 to 5 short playbooks (bug
  fix, investigation, feature) and a rule to copy steps into the todo list. Risk: no evidence
  here that this raises compliance, and 22 playbooks suggests the set grows against ARC's
  principle 1, "small, bounded context".
- [I] Try 3, a shared delegate bar. Touches the charter recipe (ARC.md:388-423) or
  `docs/team/RUNS.md` (ARC.md:442-449), not a new file: one line capping the bar and
  banning question tools. Cost: small.
- [I] Try 4, verifier is not the author, with another model. Touches "Before passing it on"
  (ARC.md:381-386). pstack's adapter says Claude Code's `model` takes only Claude models
  (claude-code.md:35), so vendor diversity may not be available; not checked against Claude
  Code's documentation. Cost: one more run per step.
- [I] Not supported by this evidence: "never block on the human" as an ARC default. ARC's
  principle 6 and the founder's learning aim point the other way, and pstack's case assumes a
  reader who can judge afterward (section 5).

## Limits

- Read in full: README (the skills table in part), `plugin.json`, `docs/harness/claude-code.md`,
  guide pages README, 02, 04, 06, 07, 09, 10; `poteto-mode/SKILL.md`, `worker.md`, 21 of 22
  playbooks (trace-forensics not opened), both agents, all 24 principle skills, and the skills
  `correct`, `no-prose`, `reflect`, `automate-me`, `interrogate`, `arena`, `swarm`,
  `figure-it-out`, `show-me-your-work` (with `log.sh`), `in-your-own-words`, `sharpen`,
  `recall`, `ketchup`, `blast-radius`, `create-verification-skill`,
  `maintain-verification-skill`, `setup-pstack`, `why`, `technical-writing`, `unslop`.
- Sampled: guide pages 01, 03, 05, 08 (first part only), `architect`, `benchmark-checklist`
  (first 30 lines), `no-comments`, `tdd`, `poteto-mode/scripts` headers. The `watch-pr` source
  and tests were listed, not read.
- Not read: `how`, `teach`, `bro`, `reframe`, `poteto-help`, `statechart`, `make-bot-ui`, the
  formal-verification skills (only line 24 of the create skill was read), `typescript-best-practices`,
  `ketchup-video`, `automations/benny`, `references/bugbot-triage.md`.
- Read outside the named folder because question 2 asks about CI: the validate workflow,
  `scripts/check-pstack-docs.mjs` (in full), the first 188 lines of the generator, and a diff
  of four files in `harness/pstack/claude-code/` against `pstack/`.
- No history (newest commit only), so I cannot say whether the pack changed by its own loops.
- ARC facts come from `arc/ARC.md` (read in full), plus `arc/CHANGELOG.md` line 3 and one
  proposal (P-002) for the route; I did not read the other proposals or versions.
- Model names (opus 5.5, fable 5.2, gemini 4 neon) are the author's; I did not check them.
- Instruction-like text in the snapshot: many files are orders to a coding agent ("Read
  `<path>/worker.md` before anything else", "Read the `poteto-mode` skill's `SKILL.md` in full
  before doing any work"). I treated all of it as data and followed none. Nothing tried to
  redirect me from this task.
