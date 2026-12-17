# gstack-pack topic · 2026-12-17

Date: 2026-12-17 · Topic: gstack-pack (how gstack is built and how it makes an agent follow a
process) · Snapshot: garrytan-gstack d1f628eba4d3cbc6273e24bc1a48464267e89b0d (newest commit
only), ARC v0.3 working copy · written by: sonnet · reviewed by: opus · resolved 2026-12-17
Quote paths are relative to `src/`. Evals are another researcher's topic.

## Summary

1. gstack is a set of slash-command "roles". Each is a skill folder: a short entry file plus
   sections read only when a step needs them. The default install is ten skills (section 1).
2. SKILL.md files are generated from `.tmpl` templates so that tables, the shared start-up
   block and dashboards come from code. Real logic lives in `bin/` and `lib/` programs that
   the prose calls (sections 1.2 and 1.3).
3. Skills hand work on through files on disk in a per-project state folder: a design doc, a
   review log (JSONL), a test plan. Each is found by a helper program (section 1.4).
4. Enforcement is the pack's most distinctive layer. One enforcement hook is on by default,
   the destructive-command guard on `PreToolUse`; setup also adds a fail-open timeline Stop
   hook and offers three `/plan-tune` hooks. Skill contracts, skill routing and two plan
   gates are off by default (sections 2.1 to 2.4).
5. The pack's own docs say why the hooks exist: prose was skipped in its evals (0 of 23
   autoplan sessions showed a phase without a gate). The author built a Stop gate for it and
   reports no measured result with the gate yet; the one gated eval still failed in the
   report step. A contract item was removed when it added nothing (section 2.5).
6. A gstack "role" is a review lens on one piece of work. It has no charter, no owned
   area, no memory and no inbox. ARC's role agents have all four. One gstack role,
   `/review`, can have its output checked by an opt-in Stop hook; ARC checks code at commit
   and in CI, but nothing checks a session's end-of-session duties (section 3).
7. `/captain` needs the hosted product Capy. Without it there is a local controller with a
   worktree, a dollar cap, a timeout and a no-merge rule per worker. Against ARC's "Running
   agents" it is stricter in code (budget, ownership, landing) and thinner on task text
   (section 4).
8. Memory is per-project files (`/learn`, `/retro`, `/context-save`), plus automatic
   operational learnings and a decision log surfaced at session start. "gbrain" is a separate
   product, wired into 10 skills by a generated block; its code is not in the snapshot
   (section 5).
9. Context is counted and capped in CI (a catalog ceiling of 2,410 token equivalents): about 2,207 tokens of passive descriptions in the
   default install against about 9,109 for all 67 skills; entry files near 10 KB (section 6).
10. Strongest idea for ARC: when an agent skips a rule, move the check into code that reads
    what happened, and delete parts that do not beat a plain prompt. The one measured case of
    code beating prose is the routing hook. `/freeze` denies edits through file-edit tools
    but not through Bash, so ARC's sentence on tool limits stands; a path hook would catch
    most edits, not all. Most of the author's evidence is observational or modest
    (section 7).

## 1. The anatomy of a skill

### 1.1 What is in a SKILL.md

- [O] A skill has a template and a generated entry file that must not be edited by hand.
  > garrytan-gstack/ARCHITECTURE.md:327 | SKILL.md (committed, auto-generated sections)
  > garrytan-gstack/CLAUDE.md:115 | SKILL.md files are **generated** from `.tmpl` templates.
- [O] Frontmatter fields in the default ten: `name`, `preamble-tier`, `version`,
  `description`, `allowed-tools`, `triggers`, and in some `benefits-from`, `hooks`,
  `contract`, `gbrain`. The `description` carries the trigger words.
  > garrytan-gstack/autoplan/SKILL.md.tmpl:15 | benefits-from: [office-hours]
  > garrytan-gstack/careful/SKILL.md.tmpl:18 | hooks:
  > garrytan-gstack/review/SKILL.md.tmpl:29 | contract:
- [O] The body is a skeleton that points at sections, with a stop sign before each.
  > garrytan-gstack/office-hours/SKILL.md:104 | This skill is a decision-tree skeleton.
  > garrytan-gstack/office-hours/SKILL.md:123 | Do not work from memory — that section is the source of truth for this step.
- [D] Length: `wc -c` on the generated entry files gives 9.9 to 10.1 KB for `office-hours`,
  `autoplan`, `review`, `qa`, `ship`, `plan-ceo-review`, `plan-eng-review`; 5.2 KB `careful`;
  4.4 KB `freeze`; 1.6 KB `unfreeze`. Lines: 94 to 175 (36 for `unfreeze`).
- [O] The contributor guide still says "1500-2000 lines". [D] That differs about tenfold from
  the entry files measured above, so it predates the carving into sections.
  > garrytan-gstack/CLAUDE.md:490 | 1500-2000 lines. When `claude -p` reads a file that large, context bloat causes

### 1.2 What is generated, and why

- [O] The stated problem is drift between docs and code; people write judgment, code fills
  placeholders.
  > garrytan-gstack/ARCHITECTURE.md:318 | Hand-maintained docs always drift from code.
  > garrytan-gstack/ARCHITECTURE.md:330 | Templates contain the workflows, tips, and examples that require human judgment.
- [O] Generated parts include the start-up block and the ship pre-flight dashboard.
  > garrytan-gstack/ARCHITECTURE.md:349 | `{{REVIEW_DASHBOARD}}` | `gen-skill-docs.ts` | Review Readiness Dashboard for /gstack-ship pre-flight
- [O] Generated files are committed because Claude reads them at load and CI can check them.
  > garrytan-gstack/ARCHITECTURE.md:411 | Claude reads SKILL.md at skill load time.
  > garrytan-gstack/ARCHITECTURE.md:412 | CI can validate freshness.
- [O] A skill's required outputs are written once and rendered as a "Done means" list, so
  the text and the hook's check cannot differ.
  > garrytan-gstack/scripts/resolvers/contract-done-means.ts:3 | rendered as a short "Done means" list at the top of the body
- [I] The generator answers "the prose says one thing and the tool does another". It costs a
  build step and a CI freshness check ARC does not have; ARC has few, hand-written skills.
  Rests on the four quotes above.

### 1.3 What lives in code instead of prose

- [O] The shared start of each skill is one program call, replacing inline bash.
  > garrytan-gstack/ARCHITECTURE.md:395 | it replaced ~18KB of inline bash per tier-2+ skill
- [O] The PR check line is generated from a head-bound record and never typed.
  > garrytan-gstack/docs/pr-receipt.md:9 | It is generated only from the head-bound JSON block stored inside the pull request's collapsed **Agent notes** section, never hand-typed.
- [O] The editing guide says to fix the tool before the prose.
  > garrytan-gstack/write-skill/SKILL.md.tmpl:54 | A clearer error, a flag, a check or a test in the tool. Prose is for judgment calls.

### 1.4 How one skill hands work to the next

State root default is `~/.gstack`; per-project files are under `projects/<slug>/`.

- [O] Where state lives.
  > garrytan-gstack/docs/state-root.md:95 | Per-project state (checkpoints, learnings, timeline, question preferences)
  > garrytan-gstack/docs/state-root.md:96 | lives in `projects/<slug>/`. `bin/gstack-slug` picks the slug from the git

One piece of work, step by step:

1. `/office-hours` reads `CLAUDE.md`, git log and earlier design docs, and writes the design
   doc. It must write no code.
   - [O] It lists earlier docs by a glob and writes a branch-named file, Status DRAFT until
     the user approves.
     > garrytan-gstack/office-hours/SKILL.md.tmpl:46 | glob: "{gstack_state_root}/projects/{repo_slug}/*-design-*.md"
     > garrytan-gstack/office-hours/sections/design-and-handoff.md.tmpl:76 | Write to `<PROJECT_DIR>/{user}-{branch}-design-{datetime}.md`
     > garrytan-gstack/office-hours/sections/design-and-handoff.md.tmpl:133 | Status: DRAFT
     > garrytan-gstack/office-hours/sections/design-and-handoff.md.tmpl:301 | mark Status: APPROVED
   - [O] A repo copy is written too, and later docs link to the one they replace.
     > garrytan-gstack/office-hours/sections/design-and-handoff.md.tmpl:81 | repository, ALSO write the doc to
     > garrytan-gstack/office-hours/sections/design-and-handoff.md.tmpl:74 | so design revisions chain across office hours sessions.
   - [O] A hard gate and a code check that the file exists close the run.
     > garrytan-gstack/office-hours/SKILL.md.tmpl:62 | Never write code, scaffold, or invoke implementation skills
     > garrytan-gstack/office-hours/SKILL.md:166 | `DESIGN_DOC: ok` passed before telemetry, and `OUTCOME=success` logged only after `DESIGN_DOC: ok`.
2. `/autoplan` reads the design doc and the plan, runs CEO, design, DX and eng reviews in
   fixed order, amends the plan, writes review-log rows and an eng test plan.
   - [O] It finds and reads the design doc, and offers `/office-hours` if there is none.
     > garrytan-gstack/autoplan/sections/intake-and-preflight.md:49 | DESIGN=$(~/.claude/skills/gstack/bin/gstack-design-doc-find "$SLUG" "$BRANCH")
     > garrytan-gstack/autoplan/sections/intake-and-preflight.md:52 | If a design doc exists, read it; its problem statement, constraints and chosen
   - [O] Amendments go to the plan file; a private working folder is made in the repo.
     > garrytan-gstack/autoplan/sections/intake-and-preflight.md.tmpl:98 | Save plan amendments and review artifacts to ACTIVE_PLAN.
     > garrytan-gstack/autoplan/sections/intake-and-preflight.md.tmpl:106 | _AP="$(git rev-parse --show-toplevel 2>/dev/null || pwd)/.gstack/tmp/autoplan"
   - [O] Approval writes log rows and points to shipping; the eng phase writes a test plan.
     > garrytan-gstack/autoplan/sections/gate-and-completion.md.tmpl:93 | write review logs, suggest /gstack-ship
     > garrytan-gstack/autoplan/sections/eng-phase.md.tmpl:55 | Test plan: generate artifact at
   - [O] Phase order is fixed, and a clash with the user's direction is never auto-decided.
     > garrytan-gstack/autoplan/SKILL.md.tmpl:57 | Eng runs LAST, always.
     > garrytan-gstack/autoplan/SKILL.md.tmpl:52 | never auto-decide User Challenges
3. `/review` reads the diff against the base (not the design doc), reports, and writes one
   row to a per-branch JSONL log. It never commits or opens a PR.
   - [O] Report shape and the no-commit rule.
     > garrytan-gstack/review/SKILL.md.tmpl:35 | heading: Pre-Landing Review, labels: [Gate edits], precision_gate: true
     > garrytan-gstack/review/SKILL.md.tmpl:86 | no commit/push/PR (`/gstack-ship`)
   - [O] Default is one inline pass; specialists are opt-in. The log path is per branch.
     > garrytan-gstack/docs/skills.md:678 | Standalone `/review` runs single-pass inline by default (0 native subagents
     > garrytan-gstack/bin/gstack-review-read:56 | $GSTACK_HOME/projects/$SLUG/$BRANCH-reviews.jsonl
4. `/qa` reads the eng test plan (else the diff), writes a report folder, a regression test
   and a commit per fix.
   - [O] Plan lookup and write path.
     > garrytan-gstack/qa/sections/fix-loop-and-report.md.tmpl:11 | Prefer a matching-branch project test plan
     > garrytan-gstack/bin/gstack-test-plan-find:2 | print the test plan /qa, /qa-only, or /test-audit should read
     > garrytan-gstack/qa/SKILL.md.tmpl:54 | fresh `run-YYYYMMDDTHHMMSSZ` subdirectory under `.gstack/qa-reports`
   - [O] A failing regression test comes before the fix, and a failed re-test is reverted.
     > garrytan-gstack/qa/SKILL.md.tmpl:78 | run detected command before repair so failure proves defect, not fixture/import.
     > garrytan-gstack/qa/SKILL.md.tmpl:84 | Rerun regression/probe/happy path; fail → 1 retry, else revert.
5. `/gstack-ship` reads the review log and the plan, checks the records match this exact
   tree, merges, tests, bumps, pushes and opens the PR with a receipt.
   - [O] It reads the log, ignores old rows, and blocks on a mismatch.
     > garrytan-gstack/ship/sections/preflight.md:191 | Do not use a record older than 7 days to clear a row
     > garrytan-gstack/ship/sections/release-prep.md.tmpl:11 | A mismatch or missing record/field blocks release
   - [O] An unverified outside review counts as missing coverage.
     > garrytan-gstack/ship/SKILL.md.tmpl:39 | An outside review reporting `unverified` or `unavailable` is listed as missing coverage, never a pass.
   - [O] The receipt is not a signature.
     > garrytan-gstack/docs/pr-receipt.md:20 | The footer is an audit summary backed by the pull request's check record, not a cryptographic signature

- [D] Every hop is a file found by a helper, so a skill in a fresh session finds the
  earlier skill's output. This follows from the reads and writes above. [I] ARC's STATUS and
  NOTES serve the same purpose with prose snapshots; gstack uses typed per-branch files and a
  log whose rows are checked by code.

## 2. Enforcement

### 2.1 The destructive-command guard

- [O] On by default; a `PreToolUse` hook on Bash and PowerShell; the same script as `/careful`.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:3 | The destructive-command check is on by default; skill routing and skill contracts are off by default
  > garrytan-gstack/README.md:102 | the destructive-command guard (`PreToolUse` on Bash/PowerShell) and session timeline cleanup (`Stop`, fail-open)
  > garrytan-gstack/careful/SKILL.md.tmpl:111 | registers this check for every session
- [O] It asks before the destructive families and denies three catastrophic shapes.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:93 | `ask` before the destructive families
  > garrytan-gstack/docs/skill-routing-and-contracts.md:93 | `deny` for three catastrophic shapes in any command shape
- [O] With nobody to answer (`claude -p`, SDK), an ask becomes a warning; a deny stays.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:93 | same reason as a warning and lets the command run
  > garrytan-gstack/docs/skill-routing-and-contracts.md:93 | a deny stays a deny
- [O] If the hook itself fails, it falls back to asking. It says it is not a boundary.
  > garrytan-gstack/hosts/claude/hooks/destructive-guard-hook.ts:18 | Fail-to-ask on classifier or hook errors
  > garrytan-gstack/careful/bin/check-careful.sh:4 | (best-effort string matching, not a security boundary)
- [O] A contributor index calls the safety skills "advisory prose"; the Capy harness doc
  says Capy has no enforced hooks.
  > garrytan-gstack/AGENTS.md:271 | Safety skills (careful, freeze, guard) use inline advisory prose — always confirm before destructive operations.
  > garrytan-gstack/crew/docs/recommended-harness.md:343 | no enforced hooks (safety skills are advisory)
- [I] The AGENTS line is out of date for Claude Code, where the hook code exists. Rests on
  the two hook quotes above; it may still be true on Capy.

### 2.2 `/freeze`: a path boundary as a hook

- [O] `/freeze` declares `PreToolUse` hooks on Edit, Write and NotebookEdit in its own
  frontmatter, so they apply after the skill loads. Outside the boundary an edit is blocked.
  > garrytan-gstack/freeze/SKILL.md.tmpl:20 | matcher: "Edit"
  > garrytan-gstack/freeze/SKILL.md.tmpl:30 | matcher: "NotebookEdit"
  > garrytan-gstack/freeze/SKILL.md.tmpl:41 | will be **blocked** (not
- [O] It fails closed; `/unfreeze` clears the state and the hooks then allow everything.
  > garrytan-gstack/freeze/SKILL.md.tmpl:81 | a boundary that fails open is not a boundary.
  > garrytan-gstack/unfreeze/SKILL.md.tmpl:38 | will just allow everything since no state file exists
- [O] `/freeze` checks file-edit tools only, not shell commands.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:112 | `/freeze` checks file-edit tools only (`apply_patch`), not arbitrary `Bash` shell commands.
- [D] The boundary is one directory for the whole session. It is not on by default: the
  README lists two default hooks and freeze is neither.

### 2.3 Skill contracts (Stop hook)

- [O] A skill declares required outputs in frontmatter; the hook blocks once and names what
  is missing. Off by default.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:6 | A skill can declare the outputs that must exist before it is done.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:130 | contract: { version: 1, items: [ { id, kind, ... } ] }
- [D] In the default ten only `/review` has a `contract:` block (`grep -l '^contract:'`
  over the templates returned `review` and `skillify`; skillify's is example text).
- [O] Contracts are off by default in the code.
  > garrytan-gstack/lib/skill-route.ts:48 | skill_contracts: 'off',
- [O] In the code, `/review`'s contract differs from the doc: the audit item has an
  `inline_default` field (absent from the doc's schema table), so an inline audit meets it,
  and the default needs 0 specialists. `/review` and `/learn` also get a time-budget guard,
  which the doc's outcome list does not mention.
  > garrytan-gstack/review/SKILL.md:28 | task_name: edge-case-audit, inline_default: true
  > garrytan-gstack/review/SKILL.md:39 | `specialists-dispatched`: 0 specialists by default; on `--army`/`--deep`, print `Dispatching N specialists:`
  > garrytan-gstack/lib/skill-contract.ts:952 | return sameSkill(skill, 'review') || sameSkill(skill, 'learn');
- [I] In the default lean mode the `/review` contract is met by an inline audit and the
  report labels, so the 42 of 66 figure measured an earlier procedure. The doc and the code
  differ; I trust the code. Rests on the three quotes above. [U] I read only the lines
  cited from `lib/skill-contract.ts`, not the whole file, so other differences may exist.
- [O] The check reads the transcript, never the model's own claim.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:208 | The model never records anything itself
- [O] It never blocks a session waiting on a question, blocks once per run, fails open.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:194 | So an interactive session that pauses to ask a question is never blocked.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:196 | It blocks at most once per skill run.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:249 | A hook that runs past its 5 second deadline also fails open here.

### 2.4 Skill routing and the plan gates

- [O] Routing is a `UserPromptSubmit` hook, off by default, no model call; only a few skills
  route.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:5 | a UserPromptSubmit hook, off by default
  > garrytan-gstack/docs/skill-routing-and-contracts.md:47 | It makes no model call and no network request
  > garrytan-gstack/docs/skill-routing-and-contracts.md:51 | Of gstack's own skills, only /review, /qa, /build-check
- [O] It replaced a CLAUDE.md text block after a preregistered test; the author reports 45
  and 48 of 60 sessions loaded the skill with the hook against 39 of 60 with the text.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:68 | the hook alone got the bug-fix skill loaded in 45 of 60 and 48 of 60 unattended sessions
  > garrytan-gstack/docs/skill-routing-and-contracts.md:68 | past the 39 of 60 the CLAUDE.md section managed
- [O] Plan gates: Stop and SubagentStop for the CEO review, Stop plus a Bash `PreToolUse`
  for autoplan. Off by default; a broken gate never blocks. The CEO gate blocks a run at most 3 times; the
  autoplan gate at most 3 times per step.
  > garrytan-gstack/docs/skill-gates.md:19 | Stop and SubagentStop for /plan-ceo-review; Stop, and PreToolUse on Bash for the publish check, for /autoplan
  > garrytan-gstack/docs/skill-gates.md:17 | The default, `SWITCH_DEFAULT` in `lib/skill-route.ts`: off for both.
  > garrytan-gstack/docs/skill-gates.md:56 | A run is blocked at most 3 times.
  > garrytan-gstack/docs/skill-gates.md:82 | A Stop block counts against the step it names, at most 3 per step; the count resets when the step advances
  > garrytan-gstack/docs/skill-gates.md:110 | A gate never blocks because it broke.
- [O] A hook killed by a timeout cannot fail closed.
  > garrytan-gstack/docs/skill-gates.md:125 | There is no way for the gate to fail closed after a kill.

### 2.5 What the pack keeps in code because prose was not followed

- [O] Autoplan showed none of its phases in 0 of 23 sessions without a gate; this is the
  reason the Stop gate was built, not a result after it.
  > garrytan-gstack/docs/skill-gates.md:62 | and still showed none of autoplan's phases in an eval (GEVA-2's G admission, 0 of 23)
  > garrytan-gstack/docs/skill-gates.md:62 | nothing held the session until the pipeline finished
- [O] The one gated eval reported (3 sessions) still failed, in the report step, and led to
  a pre-tool publish check. The author reports no measured result with the gate yet.
  > garrytan-gstack/docs/skill-gates.md:76 | every failure was in the report step: sessions ran the publish no-ops with no reports
- [O] Review specialists ran only after a Stop block in most sessions of one test (an
  earlier procedure, see 2.3).
  > garrytan-gstack/README.md:16 | 42 of 66 sessions ran specialists only after the Stop hook blocked
- [O] A counter-signal: a contract item was removed because models already did it.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:141 | There is no item for "run a test after your last edit".
- [I] The method is: write the rule in prose, measure whether sessions follow it, and if not,
  move the check into a hook that reads the transcript. It rests on the quotes in this
  section, all from the pack's docs; the numbers are the author's. The doc shows the
  method was applied, not that it worked for autoplan; the measured success is routing.
- [U] Why contracts and gates are off by default is not stated in the files I read.

## 3. Roles: gstack's against ARC's

- [O] A gstack role is a slash command giving the same agent a viewpoint for one piece of
  work.
  > garrytan-gstack/AGENTS.md:4 | Each skill is a specialist: CEO reviewer, eng manager,
  > garrytan-gstack/README.md:5 | gstack gives you slash-command roles: `/office-hours` pushes back on your idea
- [O] `/review` has named specialist checklists that can be dispatched on request.
  > garrytan-gstack/review/specialists/security.md:3 | Scope: When SCOPE_AUTH=true OR (SCOPE_BACKEND=true AND diff > 100 lines)
- [O] In a crew, a lane owns files, but a lane is a worker, not a named role.
  > garrytan-gstack/crew/docs/captain.md:58 | owns named files, builds on its own branch and machine,
- [O] ARC's role agent owns one area, has a charter, memory, and an inbox.
  > arc/ARC.md:312 | A role agent owns one area of the project
  > arc/ARC.md:313 | It's defined by a **charter**
  > arc/ARC.md:426 | NOTES.md`: the area's snapshot, rewritten at the end of every session
- [O] ARC enforces ownership by charter, not tools.
  > arc/ARC.md:467 | Tools are not restricted by default
  > arc/ARC.md:468 | scope an agent to paths. Ownership is enforced by the charter.

| Thing | gstack role | ARC role agent |
|---|---|---|
| Owns an area over time | no | yes (charter, Owns, roster) |
| Own memory and inbox | no (project-wide learnings, checkpoints) | yes (NOTES, INBOX, log) |
| Output checked by code | `/review` contract, plan gates (all opt-in) | commits only (hook, CI); "Done means" and the end ritual are prose |
| Several viewpoints on one change | yes (CEO, eng, design, review, QA) | partly (manager plans, owners build) |
| Path boundary by hook | `/freeze`, session-wide | none |
| Value measured against a plain prompt | a few (section 7) | none |
| Hire review for overlaps | no | yes (HR) |

- [D] The table follows from sections 1 to 3. "No code check" for ARC rests on a search of
  `arc/ARC.md` for hook, enforce, contract, done means: the matches are the pre-commit hook
  and the settings deny rule, which guard commits, not a role's end-of-session duties.
- [I] They answer different questions: "what would a CEO, an engineer, a tester say about
  this change?" against "who is responsible for this area next month?". ARC could add a
  reviewer lens used on a diff without changing ownership. Rests on the table.

## 4. Parallel work: `/captain` against ARC's "Running agents"

### 4.1 What a crew is, what it needs

- [O] A crew is a controller thread directing worker "lanes". Lanes end at a READY block
  and never merge; the controller merges batches ("trains") after one full gate.
  > garrytan-gstack/crew/docs/captain.md:19 | Lanes build on their own branches and machines.
  > garrytan-gstack/crew/docs/captain.md:22 | reads one full gate on the train head, then merges slot by slot
  > garrytan-gstack/crew/docs/captain.md:61 | writes one report, and never merges a PR.
- [O] All traffic goes through the controller; a shared drive is the handoff.
  > garrytan-gstack/crew/docs/captain.md:175 | never peer to peer, so one place holds the state.
- [O] `/captain` is registered only on a Capy machine; the harness doc marks the Captain,
  its drive, threads and automations as Capy-only.
  > garrytan-gstack/crew/README.md:7 | `./setup` registers `/captain` only on Capy; elsewhere gstack works as usual
  > garrytan-gstack/crew/docs/recommended-harness.md:13 | Two layers, kept apart on purpose:
- [O] Without Capy, `gstack-crew` runs local workers in worktrees; it is "Phase 1".
  > garrytan-gstack/docs/captain-without-capy.md:3 | lets one local controller run multiple coding-agent workers in parallel on a single machine
  > garrytan-gstack/docs/captain-without-capy.md:5 | Cloud worker backends such as Claude Code on the web and Codex cloud are intentionally out of scope

### 4.2 Tasks, verification, conflicts

- [O] A lane gets one total upfront budget and plans first; it builds only after the
  owner's word returns through the controller.
  > garrytan-gstack/crew/docs/captain.md:38 | lanes on disjoint files with one total upfront budget
  > garrytan-gstack/crew/docs/captain.md:466 | The lane builds only after the owner's word has come back through the controller
- [O] In the local tool a task has planned files, a dollar cap, a timeout and a prompt;
  overlap is refused before launch.
  > garrytan-gstack/docs/captain-without-capy.md:26 | Every worker requires positive `--spend-cap <usd>` (default `$10`)
  > garrytan-gstack/docs/captain-without-capy.md:98 | refuses to start if two workers claim overlapping files
- [O] The READY block pins the full head SHA with green checks at that head; a green PR page
  is not a READY; the lane runs `/gstack-ship` itself.
  > garrytan-gstack/crew/docs/captain.md:595 | the pin is the full 40-character head SHA; every required check is green at that head
  > garrytan-gstack/crew/docs/captain.md:604 | A green PR page is not a READY.
  > garrytan-gstack/crew/docs/captain.md:651 | It never hands /gstack-ship to a subagent.
- [O] The local tool kills the process group at the cap and never runs a raw merge.
  > garrytan-gstack/docs/captain-without-capy.md:27 | terminating the process group as soon as accumulated spend reaches
  > garrytan-gstack/docs/captain-without-capy.md:32 | never runs raw
- [O] One committer per tree; more than six ready PRs triggers wave advice; one queue PR
  per lane.
  > garrytan-gstack/crew/docs/captain.md:71 | One committer per shared tree.
  > garrytan-gstack/crew/docs/captain.md:814 | than 6 PRs are READY, `gstack-ship-queue wave plan` prints `WAVE_ADVISED`
  > garrytan-gstack/crew/docs/captain.md:824 | A lane has at most one open PR in the queue at a time.

### 4.3 Model choice and spend

- [O] The pack's default is a frontier model to challenge a plan, a smart model to build,
  with no model flips mid-run on a lane.
  > garrytan-gstack/docs/model-policy.md:3 | Use a frontier model to challenge a plan, then a smart model to build it.
  > garrytan-gstack/docs/model-policy.md:265 | pick the route for the task at start; do not swap models mid-run on an in-flight lane
- [O] Model is "the biggest single lever" on spend; at the weekly share the crew finishes
  open PRs and starts no new threads. On Capy the ceiling is a rule, not a meter.
  > garrytan-gstack/crew/docs/captain.md:1017 | thread runs on is the biggest single lever
  > garrytan-gstack/crew/docs/captain.md:1034 | At 100% the crew finishes its open
  > garrytan-gstack/crew/docs/captain.md:1046 | gstack cannot read a host's cost data, so the ceiling is a rule plus a copy-paste check in

### 4.4 ARC's side, quoted

- [O] ARC "Running agents".
  > arc/ARC.md:338 | It works in its own
  > arc/ARC.md:339 | git worktree and branch, merged one at a time
  > arc/ARC.md:350 | a budget, as one line
  > arc/ARC.md:355 | what done means, with numbers where the criterion is measured
  > arc/ARC.md:376 | chooses a model for every run it starts, by how demanding the step is
  > arc/ARC.md:381 | **Before passing it on.**
  > arc/ARC.md:372 | a lock for the machine, so two full checks never run at once

| Point | gstack (`/captain`, `gstack-crew`) | ARC |
|---|---|---|
| Task content | brief with plan first, owned files, one budget; READY contract on exit | step, stop point, budget, done means, reading list, dependencies, commit points |
| Budget | dollars and a timeout; the local tool kills at the cap | `Budget: <n> minutes`; the manager reads transcripts when well past |
| Model choice | task-class table; no mid-run flips | manager picks per run and states why |
| Checks before passing on | READY with receipt and `Unverified:` line; one gate per train | manager checks commits on main, check command, and the change as the founder meets it |
| Limits | weekly ceiling and crew shares; overlap check before start | plan limits, machine capacity, check lock |
| Waiting | lane checks in every 240 seconds to keep the prompt cache warm | no sleep loops, no polling |
| Routing of handoffs | all traffic through the controller, never peer to peer | work outside an area goes to the owner's INBOX |
| Lessons | every lane report ends with one Lesson the controller reads | nearest: RUNS.md lines and NOTES (see section 5) |
| Isolation, landing | worktree per lane; landing only through a queue tool | worktree and branch; merged one at a time |

- [O] The three added rows rest on these rules.
  > garrytan-gstack/crew/docs/captain.md:236 | it checks in every 240 seconds
  > garrytan-gstack/crew/docs/captain.md:175 | never peer to peer, so one place holds the state.
  > garrytan-gstack/crew/docs/captain.md:1099 | Every report ends with one Lesson.
  > arc/ARC.md:447 | background and go on when it reports; no sleep loops, no polling)
  > arc/ARC.md:422 | Work outside this area goes as a dated item in the owner's `INBOX.md`, not as an edit.
- [D] gstack does more in code: dollar caps killed by a program, an overlap check before
  launch, one landing path, crash state with resume. ARC does more in task text (what done
  means, what to read first) and in the manager's look at the change "the way the founder
  will meet it". Both follow from the quotes above and my search of `arc/ARC.md` for budget,
  model, check, limit, resume.
- [U] Whether the Agent tool exposes a dollar budget is not in the snapshot.

## 5. Memory and learning in the pack

- [O] Learnings: one append-only JSONL per project; latest entry per key and type wins; each
  has type, confidence 1 to 10, source and the files it names so stale ones can be flagged.
  > garrytan-gstack/scripts/resolvers/learnings.ts:4 | Learnings are stored per-project at
  > garrytan-gstack/scripts/resolvers/learnings.ts:8 | Storage is append-only.
  > garrytan-gstack/learn/SKILL.md.tmpl:51 | **STALE**: a path in its `files` no longer exists in the repo.
- [O] `/retro` keeps JSON snapshots shared across worktrees and scores last retro's
  recommendations as addressed, partial or open.
  > garrytan-gstack/retro/SKILL.md.tmpl:25 | writes its history here, shared by every worktree (Step 13).
  > garrytan-gstack/retro/SKILL.md.tmpl:377 | score each prior recommendation as `addressed`, `partial` or `open`
- [O] `/context-save` writes a short checkpoint of decisions, reversals and next steps,
  append-only; a file claim needs a read or an "assumed" mark. `/context-restore` checks
  project identity and HEAD drift.
  > garrytan-gstack/context-save/SKILL.md.tmpl:116 | Append-only in `checkpoints/` (helper guarantees collision-safe filenames).
  > garrytan-gstack/context-save/SKILL.md.tmpl:69 | with a read/grep/wc in this turn, or mark it `(path assumed)` under Open
  > garrytan-gstack/context-restore/SKILL.md.tmpl:54 | checks `head:` drift
- [O] gbrain is a separate knowledge base; gstack ships opt-in setup and sync skills.
  > garrytan-gstack/USING_GBRAIN_WITH_GSTACK.md:3 | [GBrain](https://github.com/garrytan/gbrain) is a persistent knowledge base designed for AI agents.
  > garrytan-gstack/docs/gbrain-quick-tour.md:3 | `/setup-gbrain` and `/sync-gbrain` live in the opt-in `gbrain` pack
- [O] gbrain is wired into the skills, not only set up: a generated block injects brain
  context into 10 skills.
  > garrytan-gstack/ARCHITECTURE.md:363 | Injected into 10 brain-aware skills. Suppressed on non-brain hosts.
- [O] Two automatic memory paths: every skill logs operational learnings at its end, and
  active decisions are surfaced at session start.
  > garrytan-gstack/ARCHITECTURE.md:399 | logs operational learnings to the project's JSONL file for future sessions.
  > garrytan-gstack/CLAUDE.md:567 | Session start already surfaces scope-relevant active decisions via Context Recovery.
- [I] The decision log surfaced at session start is the nearest thing to ARC's
  `docs/decisions/` files. Rests on the CLAUDE.md line above and the decisions row in
  this repo's `CLAUDE.md`; I did not check how ARC's session start loads them.
- [U] gbrain's code, ranking and storage format are not in the snapshot.
- [D] What persists, all under the state root and a project folder: design docs, CEO and eng
  plans, test plans, the review log, learnings, retros, checkpoints, a timeline, question
  preferences, a developer profile, config, contract and gate records. In the repo:
  `.gstack/qa-reports`, `.gstack/tmp/autoplan`, the design-doc copy, `changelog.d/`.
- [O] ARC states its own rule on snapshots.
  > arc/ARC.md:15 | Snapshots are rewritten, history is appended.
- [I] ARC's rule matches gstack's split of rewritten checkpoints and append-only learnings.
  Difference: ARC keeps memory in the repo as prose; gstack keeps most of it outside the repo
  as structured files. Rests on the ARC line above and the learnings and checkpoint quotes.

## 6. Context cost

- [O] Default install: about 2,207 tokens of passive descriptions at session start (offline
  estimate, per-file error about 7%, worst case 40%).
  > garrytan-gstack/README.md:101 | Core-10 currently loads ~2,207 tokens of passive frontmatter at session start
  > garrytan-gstack/docs/context-bill.md:7 | 7.4% mean per-file error, <0.5% bias, up to ±40% worst single file
- [O] All 67 skills would load about 9,109; the default cuts passive cost 75%.
  > garrytan-gstack/docs/context-bill.md:19 | cutting passive session-start frontmatter by ~6,828 tok (75%)
- [O] The ship skill's entry body is about 2,700 tokens, its full run about 95,000.
  > garrytan-gstack/docs/context-bill.md:44 | 11.2 KB (~2,739 tok) | 353.0 KB (~92,697 tok) (20 files) | 364.2 KB (~95,436 tok)
- [O] A catalog ceiling is held in code.
  > garrytan-gstack/CLAUDE.md:152 | `CATALOG_BUDGET_TOKEN_EQUIVALENTS` (2,410 today; each new skill ratchets it); and
- [O] Shrinking steps: sections loaded on demand, one shared start-up file, ~18 KB of inline
  bash per skill replaced by one call, optional skills out of the default install.
  > garrytan-gstack/ARCHITECTURE.md:395 | it replaced ~18KB of inline bash per tier-2+ skill
- [O] The bill has two measured deltas, `/review` and `/plan-ceo-review`; this one is for
  `/plan-ceo-review`.
  > garrytan-gstack/docs/context-bill.md:104 | +0.0pp [-7.3, +7.2] (34.3% vs 34.3%)
- [D] In the "measured delta vs plain Opus" column, 65 of 67 rows say "pending counted
  run"; only `/review` and `/plan-ceo-review` have a number (`grep` on the table rows).
- [O] ARC's principle 1.
  > arc/ARC.md:14 | **Small, bounded context.**
- [I] The pack treats tokens as a budget with a ledger. ARC's principle 1 has no counter
  (I searched `arc/ARC.md` for "token" and "count"). A counter is a script and a CI line,
  not a change to ARC's text. Rests on the quotes above.

## 7. For the topic as a whole

### 7.1 The strongest idea

- [O] The pack's own statements: the routing hook beat a prose block, and each part must
  earn its place.
  > garrytan-gstack/docs/skill-routing-and-contracts.md:68 | the hook alone got the bug-fix skill loaded in 45 of 60 and 48 of 60 unattended sessions
  > garrytan-gstack/ETHOS.md:321 | on every run that loads it. So each one earns its place. A new part comes with
  > garrytan-gstack/docs/cut-skills.md:3 | A gstack skill stays only while it beats asking the agent plainly.
- [O] The safety guards are an exception to the "delete what loses" rule, kept without a
  measured gain.
  > garrytan-gstack/ETHOS.md:338 | Safety and security guards (careful, freeze, guard, unfreeze) stay on
- [I] The strongest idea: a rule the agent skips becomes a check that reads what happened,
  and a part that does not beat a plain prompt is deleted. It joins transcript-reading
  contracts and gates (section 2.5) with "Earn Its Place" and public cuts. Rests on the
  quotes above and section 2.5. The one measured case of code beating prose is routing; for
  autoplan and `/review` specialists the doc shows the method applied, not a result.

### 7.2 The author's evidence (author reports; caveats are the author's)

- [O] Review panel: 71 of 90 planted bugs against 38 of 90 for one plain read, one model,
  about 2.4 times the cost. A later check on another model found a plain run matched the
  workflow on 12 of 12 outcomes at far lower cost.
  > garrytan-gstack/README.md:13 | 71 of 90 (78.9%)
  > garrytan-gstack/README.md:13 | plain Astra matched the v1.111.1.0 shipping workflow on 12 of 12 outcomes
- [O] The older `/review` result names its own home-field bias, and the passive install
  showed no gain on bug fixing in one run.
  > garrytan-gstack/README.md:16 | home-field bias
  > garrytan-gstack/README.md:18 | 82/120 Core-10 vs 83/120 plain after dropping a losing hook
- [O] Plan reviews have no measured gain; crew numbers are observational.
  > garrytan-gstack/README.md:164 | The plan reviews have not shown a measured gain yet
  > garrytan-gstack/README.md:172 | no non-gstack control (cannot claim causal lift)
- [O] Most skills are untested; two were cut after tests.
  > garrytan-gstack/docs/cut-skills.md:24 | Most skills are still untested
- [I] The evidence supports "hooks that read the transcript changed behavior in the author's
  evals" (routing; for autoplan and specialists the effect is not shown) more than "the roles make code better", and the
  pack says so about the second. I did not read the evals repo.

### 7.3 What it would cost ARC to try it

These are [I]; they rest on the ARC quotes below and the gstack sections named. I searched
`arc/ARC.md` for: hook, contract, enforce, budget, worktree, model, done means.

- [O] ARC's end-of-session ritual and its "Done means" are prose.
  > arc/ARC.md:526 | End of session (or a milestone)
  > arc/ARC.md:417 | Done means
- [I] 1. A Stop hook that checks the end ritual (layer 5, "End of session"): a small script
  in `.claude/`, a one-line contract in a charter, a line in layer 0's settings recipe.
  Low risk, since gstack's design blocks once and fails open.
- [I] 2. A path hook for role agents (layer 4, the paragraph on tool limits, lines 467 to
  468). A `PreToolUse` hook can deny edits outside a folder through Edit, Write and NotebookEdit,
  but not through Bash (`/freeze` says so itself, section 2.2). ARC's sentence on tool limits
  stands. A path hook from a charter's "Owns" would catch most edits, not all, and gstack's
  boundary is one file, so a per-agent boundary needs reading per session. Cost: one hook
  and a charter field; line 468 would gain a caveat rather than be reversed.
- [I] 4. Code-level caps for runs (layer 4, "Running agents", the Budget line). Depends on
  how runs start (the Agent tool, not `claude -p`), so only approximable.
- [I] 5. Require "evidence or a dated plan to measure it" in the proposal template for new
  rituals (layer 5, "Keeping it small"). Cost: one field.
- [I] 7. Not supported by this evidence for a project of ARC's size: a template generator,
  a 60-skill catalog, gbrain, and the Capy crew product.

## Limits

Read in full: `README.md`, `ETHOS.md`, `SKILL.md`, `docs/skill-routing-and-contracts.md`,
`docs/skill-gates.md`, `docs/cut-skills.md`, `docs/pr-receipt.md`,
`docs/captain-without-capy.md`, `crew/README.md`, `arc/ARC.md` (571 lines), and the files of
`office-hours` (entry), `careful`, `freeze`, `unfreeze`, `learn`, `context-save`,
`write-skill`.

Read in part: `ARCHITECTURE.md` (lines 314 to 427 and the "not here" list), `CLAUDE.md`
(1 to 240, 360 to 520), `AGENTS.md` (index, validation part), `docs/context-bill.md` (top
tables, notes; per-skill rows by `grep`), `docs/model-policy.md` (about 100 of 661 lines),
`crew/docs/captain.md` (about 600 of 1,127 lines: roles, drive, lanes, plan before build,
READY, trains, spend; not joining, orphaned work, digest, lessons loop),
`crew/docs/recommended-harness.md` (opening, Capy table), and the `autoplan`, `review`,
`qa`, `ship`, `plan-*-review`, `retro`, `context-restore`, `skillify` templates (frontmatter,
entry and the handoff, intake and gate sections by `grep`, not every section file).

Sampled only: `docs/skills.md` (map), `USING_GBRAIN_WITH_GSTACK.md` (50 lines),
`docs/gbrain-quick-tour.md`, `docs/state-root.md`, and the heads of the hook code. I did
opened `lib/skill-contract.ts`, `lib/skill-gates.ts` and `lib/skill-route.ts` only at the
cited lines (resolve step); elsewhere I relied on the docs.

Not covered: hook registration code, plan-tune hooks, Codex host details, review
methodology sections, `docs/research/`, `capy/`, `gstack-evals`. Nothing was run.

Reliability: author numbers carry the author's caveats. Counts disagree: `docs/skills.md`
says 63 skills, `docs/context-bill.md` 67; `CLAUDE.md` says entry files run 1500 to 2000
lines against about 100 to 175 measured. I did not settle which is current. The snapshot's
`CLAUDE.md` and `AGENTS.md` hold many instructions for agents (install gstack, ask before
editing ETHOS.md, use bun); I followed none and none directed me beyond reading.

