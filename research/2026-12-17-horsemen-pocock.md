# Matt Pocock's skills: a study for ARC

Date: 2026-12-17. Topic: `pocock`. Snapshot: `mattpocock-skills/` at
61703f8f71d668e40369940cc95e0d758d02e67b (2026-12-17, newest commit only).
ARC compared: `arc/ARC.md` (v0.3 working copy), read in full. Written by: sonnet · reviewed by: opus · resolved 2026-12-17.

## Summary

1. The repository is a set of small markdown "skills" (instructions an agent loads on demand)
   that the author says he uses daily "to do real engineering, not vibe coding". It is built
   around four failure modes: the agent did not do what I wanted, it is too verbose, the code
   does not work, we built a ball of mud (section 7).
2. The interview (`grilling`): the agent maps the plan as a tree of decisions, asks every
   currently askable question in one numbered round with its own recommended answer, waits,
   recomputes, and stops only when nothing is left to ask and the user confirms. Facts are
   looked up by the agent; decisions belong to the human. Five skills reuse it by name
   (section 1).
3. The shared language is a root `GLOSSARY.md`, written by the agent term by term during the
   interview. A decision gets an ADR only if it is hard to reverse, surprising, and a real
   trade-off; old ADRs are deleted when replaced. ARC has no glossary and records every
   decision, never deleting (section 2).
4. Skills are user-invoked (only a human can type them) or model-invoked. "A user-invoked
   skill never calls another" follows from how the harness hides them. It is written down, but
   no script checks it: CI only checks that frontmatter parses (section 3).
5. Pipeline: grill, spec, tickets, implement, review, retro. A "tracer-bullet" ticket is a
   thin end-to-end slice; blocking edges are text in a file or native tracker links;
   `implement-spec` runs one subagent per ready ticket; `wayfinder` holds work larger than a
   session as a map of decision tickets on the issue tracker (section 4).
6. `retro` reads a session and proposes changes to the agent's environment, preferring a
   failing check to a written rule; it only proposes. ARC has one narrow loop of this kind
   (run reports to RUNS.md) but no general step (section 5).
7. His case against GSD, BMAD and Spec-Kit is one sentence: they own the process, which
   takes away your control and makes process bugs hard to fix. Judgment [I]: it does hit ARC,
   which is a process owning modes, rituals and layers. ARC answers it on control and on
   fixability of rules; on composability and ritual cost it answers only in part (layer 4
   and some ritual steps are deferred or conditional, layers 0-3 are a set).
   The two mostly work at different levels: ARC governs the organisation, he governs
   technique (section 6).
8. Nothing is measured; the author says the writing rules have no automated eval. His
   evidence is daily use, audience size, user reports and a public list of known failures
   (section 7).
9. Strongest idea for ARC [I]: the fact/decision split inside a round-based interview with an
   explicit stop condition. Cheapest piece to try: a glossary file (section 7).
10. Nothing in the snapshot tried to redirect this task; its `AGENTS.md` is written for agents
    working in that repository and I treated it as data (Limits).

## 1. The interview

- [O] The skill tells the agent to interview until shared understanding, modelling the
  subject as a tree.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:6 | Interview the user relentlessly until you reach a shared understanding.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:6 | every decision branches into the decisions that hang off it.
- [O] Questions come in rounds. A round is the whole "frontier": every decision whose
  prerequisites are settled. Each question carries a recommendation.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:8 | Ask the whole frontier in one round: number each question and give your recommended answer.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:24 | Word each question so "yes" accepts your recommended answer.
- [O] Order is by dependency: a question that hangs on an open answer waits for a later round.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:26 | Each round the user answers reshapes the tree: settled decisions push the frontier outward
- [O] Facts are the agent's work (a subagent with a fresh context); decisions are the user's.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:28 | dispatch a sub-agent with a fresh context window to find it
- [O] It stops when the frontier is empty and the human confirms.
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:30 | The session is done when the frontier is empty: every branch of the design tree visited
  > mattpocock-skills/skills/productivity/grilling/SKILL.md:30 | Do not act on it until the user confirms you have reached a shared understanding.
- [O] The docs say rounds are far fewer than questions. This is a description, not a count.
  > mattpocock-skills/docs/productivity/grilling.md:5 | Thirteen questions typically land in about three rounds rather than thirteen.
- [O] There is no question cap, and the interview is plain chat, not the harness's picker.
  > mattpocock-skills/.out-of-scope/question-limits.md:7 | some plans need three questions, some need fifty
  > mattpocock-skills/.out-of-scope/native-question-tool.md:3 | ask their questions as plain chat text.
- [O] `to-questionnaire` interviews on its own; `loop-me` runs grilling.
  > mattpocock-skills/skills/productivity/to-questionnaire/SKILL.md:9 | Interview the user only about the
  > mattpocock-skills/skills/in-progress/loop-me/SKILL.md:8 | Run a stateful `/grilling` session whose only output is
- [O] That file still describes the older one-branch rhythm; the author's text holds two
  rhythms (one branch at a time there, whole rounds in the skill, one question as an opt-out).
  > mattpocock-skills/.out-of-scope/native-question-tool.md:9 | one branch of the decision tree at a time
  > mattpocock-skills/docs/productivity/grilling.md:46 | Yes, and a large part of the audience does.
- [O] The author admits the frontier is a judgment, weaker models skip the confirmation gate,
  and the skill does not reliably load.
  > mattpocock-skills/docs/productivity/grilling.md:31 | The agent chooses it by judgement; it does not compute it from a graph.
  > mattpocock-skills/docs/productivity/grilling.md:61 | Users report this most often on lower-effort or non-frontier
  > mattpocock-skills/docs/productivity/grilling.md:73 | A skill that names another skill does not reliably cause that skill to load
- [O] How the five reuse it (each is one instruction to call `grilling`):
  > mattpocock-skills/skills/productivity/grill-me/SKILL.md:7 | Call the Skill tool with "grilling".
  > mattpocock-skills/skills/engineering/grill-with-docs/SKILL.md:7 | Call the Skill tool twice, for "grilling" and "domain-modeling".
  > mattpocock-skills/skills/engineering/triage/SKILL.md:76 | grill it into shape a round of questions at a time
  > mattpocock-skills/skills/engineering/improve-codebase-architecture/SKILL.md:64 | Once the user picks a candidate, call the Skill tool twice
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:79 | Conversation. The default case.
- [O] The author names the design goal.
  > mattpocock-skills/docs/productivity/grilling.md:86 | the single source of truth for the interview technique
- [I] What differs from "a few clarifying questions": (1) the whole askable set grouped by
  dependency, not ad hoc; (2) a recommended answer on each, so the human corrects instead of
  composing; (3) a fact/decision split, so the agent neither asks what it can look up nor
  answers what is the human's; (4) a stop rule with a human gate. Rests on SKILL.md lines 8,
  24, 26, 28, 30 above. No data shows it produces better plans [U].
- [O] ARC's Plan mode drafts a plan and lists choices made, for review afterwards.
  > arc/ARC.md:176 | Roadmap phases with criteria and "Decisions for your review"; then stop
  > arc/ARC.md:189 | List the choices you made that the founder may want to change under "Decisions for your review".
- [D] ARC's Plan mode has no interview: I searched `arc/ARC.md` for "interview", "clarif" and
  "grill" and found nothing there. ARC reviews choices after drafting; grilling elicits them
  before.
- [O] ARC's one question step is HR's hire: draft first with assumptions marked, then ask
  only about the gaps, at most five. That is close to a recommended answer per question, and
  its cap is the reverse of grilling's refusal to cap.
  > arc/ARC.md:479 | Draft first: show the full charter, assumptions marked, then ask only about the gaps (at most 5)
  > mattpocock-skills/.out-of-scope/question-limits.md:3 | does not enforce a maximum number of questions.
- [O] Grilling forbids closing on a "not verified" list of facts; ARC requires such a list.
  > mattpocock-skills/.changeset/grilling-facts-looked-up.md:5 | can no longer finish by parking unchecked facts in a "not verified" list.
  > arc/ARC.md:18 | every log entry says what was *not* verified.
- [I] The rules cover different things: grilling's is facts an interview can look up, ARC's
  is checks on built work. Adopting grilling in Plan mode needs that line drawn.

## 2. The shared language

- [O] Glossary format: bolded term, one or two sentences, and an `_Avoid_` line of rejected
  synonyms; only project-specific terms.
  > mattpocock-skills/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md:27 | When multiple words exist for the same concept, pick the best one
  > mattpocock-skills/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md:28 | One or two sentences max. Define what it IS, not what it does.
  > mattpocock-skills/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md:30 | General programming concepts (timeouts, error types, utility patterns) don't belong
- [O] Who writes it and when: the agent, inline, the moment a term resolves; created lazily;
  never a spec.
  > mattpocock-skills/skills/engineering/domain-modeling/SKILL.md:62 | Don't batch these up: capture them as they happen.
  > mattpocock-skills/skills/engineering/domain-modeling/SKILL.md:40 | Create files lazily: only when you have something to write.
  > mattpocock-skills/skills/engineering/domain-modeling/SKILL.md:64 | It is a glossary and nothing else.
- [O] The agent also challenges the user's wording against it.
  > mattpocock-skills/skills/engineering/domain-modeling/SKILL.md:46 | call it out immediately
- [O] Several contexts get a `GLOSSARY-MAP.md` pointing to one glossary each.
  > mattpocock-skills/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md:37 | A `GLOSSARY-MAP.md` at the repo root lists the contexts, where they live, and how they relate
- [O] Other skills only read it, for vocabulary; changing it is the `domain-modeling` skill.
  > mattpocock-skills/skills/engineering/to-spec/SKILL.md:13 | Use the project's domain glossary vocabulary throughout the spec, and respect any ADRs in the area you're touching.
  > mattpocock-skills/skills/productivity/wait-what/SKILL.md:7 | use the ubiquitous language from
  > mattpocock-skills/.agents/invocation.md:26 | for vocabulary is a one-line prose pointer, not the
- [O] Why he wants it, in his words (claims, not measurements).
  > mattpocock-skills/README.md:146 | So they use 20 words where 1 will do.
  > mattpocock-skills/README.md:173 | because it has access to a more concise language
- [O] The repository's own `GLOSSARY.md` is the worked example: four terms, a relationships
  list, and a "Flagged ambiguities" section recording a naming clash settled once.
  > mattpocock-skills/GLOSSARY.md:9 | _Avoid_: backlog manager, backlog backend, issue host
  > mattpocock-skills/GLOSSARY.md:29 | was previously used to mean both the
- [O] His own docs record the objection that the glossary helps humans, not the model; and
  he leaves commit timing of docs to the user.
  > mattpocock-skills/docs/engineering/grill-with-docs.md:41 | Not everyone agrees that this improves agent performance.
  > mattpocock-skills/.out-of-scope/doc-landing-flow.md:3 | The skills don't decide when a `GLOSSARY.md` change or an ADR is committed relative to the code
- [O] ADR format: a title and 1-3 sentences; options and consequences only when worth it.
  > mattpocock-skills/skills/engineering/domain-modeling/ADR-FORMAT.md:15 | That's it. An ADR can be a single paragraph.
- [O] An ADR is offered only when three tests all hold.
  > mattpocock-skills/skills/engineering/domain-modeling/ADR-FORMAT.md:36 | the cost of changing your mind later is meaningful
  > mattpocock-skills/skills/engineering/domain-modeling/ADR-FORMAT.md:37 | a future reader will look at the code and wonder
  > mattpocock-skills/skills/engineering/domain-modeling/ADR-FORMAT.md:38 | there were genuine alternatives and you picked one for specific reasons
- [O] The code says what; the ADR says why. A superseded ADR is deleted.
  > mattpocock-skills/skills/engineering/domain-modeling/ADR-FORMAT.md:26 | and delete the old ADR. Git keeps it.
- [O] ARC records every decision as a file, never deleted, with a supersedes field.
  > arc/ARC.md:262 | One file per decision, never deleted.
  > arc/ARC.md:531 | Decision file for every new decision; tick roadmap checkboxes.
  > arc/ARC.md:274 | <D-xxx, if any>
- [D] ARC has no glossary. I searched `arc/ARC.md` for "glossary", "vocabulary", "ubiquitous"
  and "terminology": no matches. The Layer 3 table (lines 258-266) lists no vocabulary file,
  and a file search of this repository outside `node_modules` found no ARC glossary.
- [I] The decision rules answer different needs. ARC (record all) gives an auditable history
  for founder review. Pocock (record only the hard cases) gives a short set an agent will
  read. ARC already limits reading cost with its own rule (next item).
- [O] ARC tells agents not to read history in full.
  > arc/ARC.md:541 | History files are never read in full; read the latest entry or `ls` the folder.
- [I] A possible gain: ARC's own words (mode, layer, run, snapshot, handoff, founder
  criterion) are decoded from prose each session. A glossary of about a dozen entries would
  apply his "20 words where 1 will do" test to ARC. Rests on README.md:146 (his unmeasured
  claim); I did not test whether ARC sessions are verbose.

## 3. The structure rule

- [O] The split is one axis, who can invoke a skill.
  > mattpocock-skills/README.md:219 | A user-invoked skill may invoke model-invoked skills, but never another user-invoked one.
- [O] Mechanism: `disable-model-invocation: true` in Claude Code, plus a paired setting in
  `agents/openai.yaml` for Codex; the harness hides the skill from the model.
  > mattpocock-skills/.agents/invocation.md:8 | so nothing but the human can fire it: no other skill can.
  > mattpocock-skills/.agents/invocation.md:22 | A user-invoked skill can never be reached this way, full stop
- [O] The reason is a trade between two costs: a description is always loaded, a hidden
  skill costs the human's memory. The cure for many hidden skills is a router.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL-MECHANICS.md:10 | Zero context load, but it spends cognitive load: you are the index that must remember it exists.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL-MECHANICS.md:22 | It can only hint, never fire them
- [D] So the "never call another" rule is a consequence, not a separate choice: a hidden skill
  cannot be named to the Skill tool. Shared reference therefore goes into a model-invoked
  skill such as `grilling`. Rests on invocation.md:8, :22 and SKILL-MECHANICS.md:14.
- [O] Enforcement in code is only frontmatter parsing (name and description present), and CI
  runs only that.
  > mattpocock-skills/scripts/check-frontmatter.mjs:33 | for (const key of ["name", "description"]) {
  > mattpocock-skills/.github/workflows/check.yml:28 | run: npm run check-frontmatter
- [D] Nothing in `scripts/` or the workflows checks that frontmatter and `agents/openai.yaml`
  agree, or that no user-invoked skill is named in another's body (grep for "disable-model"
  in `scripts/` returned nothing; the only `run:` lines are in the four workflow files).
- [O] The rest is held by written rules and the maintainer.
  > mattpocock-skills/AGENTS.md:9 | must have a reference in the top-level `README.md` and an entry in
  > mattpocock-skills/AGENTS.md:21 | is a router that lies.
- [D] 39 `SKILL.md` files by `find`; 27 entries in `.claude-plugin/plugin.json`.
- [I] The structure rests on convention plus the harness, not on a checker. That is adequate
  for one maintainer and 39 skills (27 shipped in the plugin); it would not scale to many authors.
- [O] `SCOPE.md` sets a bar: an observed failure in a real session, and fit with the
  philosophy. Popularity does not count; new skills are closed.
  > mattpocock-skills/SCOPE.md:9 | It describes something that went wrong in a real session
  > mattpocock-skills/SCOPE.md:12 | Reactions and +1 comments do not count towards it.
  > mattpocock-skills/SCOPE.md:18 | If the behaviour composes from existing skills, it does not get a new one.
- [O] Each `.out-of-scope/` file is one rejected concept with reasons and the issues that
  asked; `triage` reads them so a rejection is not re-litigated.
  > mattpocock-skills/SCOPE.md:22 | records one rejected concept and why
  > mattpocock-skills/skills/engineering/triage/SKILL.md:70 | surface any that resembles this request
  > mattpocock-skills/.out-of-scope/subagent-recursion.md:7 | The harness should be responsible for stopping infinite subagent loops, not skills.
- [D] There are 11 such files, counted from the folder listing; `SCOPE.md:24-31` links 8.
- [I] The folder is a decision log for refusals, one file per concept. It is the idea in this
  topic closest to ARC's decision files and most borrowable for a project that receives
  proposals. Rests on SCOPE.md:22 and triage/SKILL.md:70.
- [O] `writing-for-agents`, concrete rules: a "context pointer" is a line naming material and
  when to reach it; its wording decides if it fires.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:12 | A must-have target behind a weakly worded pointer is a variance bug
- [O] Two budgets, context load and cognitive load; push optional reference behind pointers.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:25 | The human is the index.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:39 | inline what every branch needs, and push behind a pointer what only some branches reach
- [O] Each step ends on a checkable completion criterion; use words the model already knows
  ("tracer bullet", "fog of war"); prefer positive instructions.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:52 | The strongest criteria are both checkable and exhaustive.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:63 | a made-up word recruits no priors
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:74 | steering by prohibition drags the forbidden behaviour into context
- [O] Prune: do not restate what the environment says; delete no-ops.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:79 | Cache what the agent cannot find by looking: the unwritten convention, the reason behind a choice, the gotcha no config confesses.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL.md:81 | an instruction the model already obeys by default pays load to say nothing
- [O] For AGENTS.md/CLAUDE.md: only navigation pointers. Any subagent gets a fresh context.
  > mattpocock-skills/skills/engineering/retro/SKILL.md:41 | They should be used incredibly sparingly, usually only for
  > mattpocock-skills/AGENTS.md:27 | Every skill that dispatches a subagent says to start it with a fresh context window.
- [O] The author says these rules are untested by machine.
  > mattpocock-skills/docs/productivity/writing-for-agents.md:47 | There is no automated eval.
- [O] ARC already limits always-loaded text.
  > arc/ARC.md:43 | hub: what the project is, where things live (stable, < 80 lines)
  > arc/ARC.md:14 | A session reads a short, fixed set of files, never "everything".
- [D] ARC has no equivalent of the no-op test or the two-loads lens for its own text: I
  searched `arc/ARC.md` for "no-op", "pointer" and "context load" and found nothing.

## 4. The pipeline

- [O] The router names one main flow and the docs show the chain.
  > mattpocock-skills/skills/engineering/ask-matt/SKILL.md:15 | The main flow: idea → ship
  > mattpocock-skills/docs/engineering/retro.md:73 | grill-with-docs → to-spec → to-tickets → implement → code-review → retro
  > mattpocock-skills/skills/engineering/ask-matt/SKILL.md:38 | so the grilling, spec, and tickets all build on the same thinking
- [O] `to-spec` synthesises without interviewing, and picks test seams, preferring few.
  > mattpocock-skills/skills/engineering/to-spec/SKILL.md:7 | Do NOT interview the user; just synthesize what you already know.
  > mattpocock-skills/skills/engineering/to-spec/SKILL.md:15 | The fewer seams across the codebase, the better - the ideal number is one.
  > mattpocock-skills/skills/engineering/to-spec/SKILL.md:55 | Do NOT include specific file paths or code snippets.
- [O] A tracer-bullet ticket is a thin, complete path through every layer, verifiable alone
  and sized for one fresh context.
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:31 | Each slice cuts a narrow but COMPLETE path through every layer
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:33 | Each slice is sized to fit in a single fresh context window
- [O] Blocking edges: each ticket lists what must finish first; text in one file per ticket
  locally (blockers numbered first), native links on a tracker. The user approves first.
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:38 | the other tickets that must complete before it can start
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:62 | Each file's "Blocked by" lists the numbers/titles it depends on.
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:63 | Use the platform's native blocking relationship where it has one
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:56 | Iterate until the user approves the breakdown.
- [O] A mechanical change across the whole codebase is the exception (expand, migrate, remove).
  The docs' support for slicing is a user team's anecdote, not the author's data.
  > mattpocock-skills/skills/engineering/to-tickets/SKILL.md:40 | keeping CI green batch to batch because the old form still exists
  > mattpocock-skills/docs/engineering/to-tickets.md:27 | One team ran a 26-ticket stack sliced by layer
- [O] `implement-spec` reads tickets as a graph, delegates all hands-on work, and keeps
  messages sparse.
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:13 | The tickets are not a list of steps.
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:15 | Delegate all hands-on work, including debugging, to subagents, each started with a fresh context window.
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:17 | Communication to and from subagents should be sparse.
- [O] Across the ready frontier: one implementer per ticket, own worktree and branch, merged
  to one integration branch; each merge may free new tickets; one review at the end.
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:29 | each in its own worktree on its own branch
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:36 | This allows for maximum concurrency.
  > mattpocock-skills/skills/engineering/implement-spec/SKILL.md:38 | Fix all issues raised by the code review in a single fresh
- [O] Limits he lists: no stop rule after the fix, stale blocked counts, merge-time collisions.
  > mattpocock-skills/docs/engineering/implement-spec.md:48 | but it doesn't yet say when to stop after that fix.
  > mattpocock-skills/docs/engineering/implement-spec.md:60 | The tracker is the right source for the starting graph but a stale one mid-run.
  > mattpocock-skills/docs/engineering/implement-spec.md:56 | Worktrees don't remove collisions; they postpone them to merge time.
- [O] `code-review` runs Standards and Spec as separate parallel subagents and does not merge
  their rankings; `pr` asks for a visual, before/after evidence and a door call.
  > mattpocock-skills/skills/engineering/code-review/SKILL.md:11 | so they don't pollute each other's context
  > mattpocock-skills/skills/engineering/code-review/SKILL.md:80 | Don't pick a single winner across axes
  > mattpocock-skills/skills/engineering/pr/SKILL.md:168 | Describe whether it's a one-way or two-way door.
- [O] `handoff` writes a dated file to the OS temp folder and warns that claims may be stale.
  It copies nothing already stored elsewhere. The docs narrow its use to work that must travel.
  > mattpocock-skills/skills/productivity/handoff/SKILL.md:10 | every claim was true then but may have moved on: check any state (branches, PRs, issues) before acting on it.
  > mattpocock-skills/skills/productivity/handoff/SKILL.md:14 | Do not duplicate content already captured in other artifacts
  > mattpocock-skills/docs/productivity/handoff.md:5 | so the skill is narrower than it sounds.
  > mattpocock-skills/docs/productivity/handoff.md:48 | Some environments clear temp between sessions
- [O] `wayfinder` is for effort too big for a session. The map is one tracker issue and an
  index; detail lives in tickets sized to one session.
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:7 | too big for one agent session
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:23 | a decision lives in exactly one place, its ticket, so the map never restates it
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:57 | sized to one 100K token agent session
- [O] A session claims a ticket by assigning it first. Unknowns not yet askable are "fog of
  war" and become tickets as answers clear them. Plan, do not build; one ticket per session.
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:67 | so concurrent sessions skip it
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:84 | Resolving a ticket clears the fog ahead of it
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:13 | produce decisions, not deliverables.
  > mattpocock-skills/skills/engineering/wayfinder/SKILL.md:105 | with the exception of research tickets.
- [D] So memory across sessions lives in the tracker: a session loads the map, claims one
  ticket, writes the answer as a comment, closes it, adds one line to "Decisions so far".
  Rests on wayfinder/SKILL.md:23, :67 and the resolution steps at lines 122-126.
- [O] Failures he lists: the agent writes the map's Notes, so it can grant itself permission
  to build; a 27-ticket plan went stale; verbose questions tire the user.
  > mattpocock-skills/docs/engineering/wayfinder.md:69 | the constraint and its exemption live in a file that the constrained agent owns
  > mattpocock-skills/docs/engineering/wayfinder.md:71 | I charted 27 tickets, and by the time I got to the thirteenth
  > mattpocock-skills/docs/engineering/wayfinder.md:81 | This is the sharpest open complaint about wayfinder
Against ARC's roadmap and handoffs (beta `software-factory`, `loop-me`: read, see Limits):

- [O] ARC's roadmap is phases with checkbox criteria, some marked for the founder; steps name
  one owner, dependencies are written as order in prose.
  > arc/ARC.md:245 | phases in order. Each phase: goal, steps, success criteria as checkboxes
  > arc/ARC.md:188 | criteria only the founder can check, marked `**Founder:**` (real-device use, feel, look, taste).
  > arc/ARC.md:185 | and dependencies are written as order ("S2 after S1")
  > arc/ARC.md:184 | a step that would need two owners is split in two
- [D] ARC cuts a step by owner (area); a tracer bullet is cut by end-to-end behaviour. The
  cuts are not exclusive. I searched `arc/ARC.md` for "vertical", "tracer" and "slice": no
  matches. Whether ARC steps tend to be horizontal is not shown by ARC.md [U].
- [O] An ARC run's task already carries what he calls context pointers; independent runs go
  in parallel and merge one at a time.
  > arc/ARC.md:357 | the files, docs and decisions to read first, by path, starting with `docs/team/RUNS.md`;
  > arc/ARC.md:355 | what done means, with numbers where the criterion is measured
  > arc/ARC.md:362 | The manager may start as many runs at once as there is independent work
  > arc/ARC.md:536 | Two agents at once each work in their own git worktree and branch. Merge one at a time
- [I] ARC and `implement-spec` converge on one shape. The difference is the graph: ARC keeps
  edges as roadmap order; he stores them per ticket in a field a program or the tracker UI can
  read. Rests on arc/ARC.md:185 against to-tickets/SKILL.md:38 and :62.
- [O] ARC hands work over through a dated inbox line, cleared when picked up.
  > arc/ARC.md:438 | items from other agents, one line each:
  > arc/ARC.md:532 | Handoffs into the owners' `INBOX.md`.
- [I] The two handoffs differ in kind: ARC's INBOX is a standing per-agent queue in the repo;
  his `handoff` is a one-off temp file whose claims it tells the reader to re-check. ARC's
  inbox line is dated, but I found no "re-check state" rule: I searched `arc/ARC.md` for
  "stale" and "re-check". Rests on handoff/SKILL.md:10 and arc/ARC.md:438-441.
- [I] ARC has STATUS.md, NOTES and Next prompts for the next session but no artifact for open
  questions with an unclear route; whether the founder meets that case is unknown [U].

## 5. Learning from sessions

- [O] `retro` looks back at a session and suggests changes to the agent's environment, not
  the code; it reads the session's own record.
  > mattpocock-skills/skills/engineering/retro/SKILL.md:7 | You are suggesting improvements to the coding agent's
  > mattpocock-skills/skills/engineering/retro/SKILL.md:13 | Read the primary sources for the session the user specifies.
- [O] It looks for seven kinds of finding (navigation, automated checks, coding standards,
  global AGENTS.md, tool economy, no-ops, information access), each with a "use when" trigger (seven, counted from lines 17 to 23).
  > mattpocock-skills/skills/engineering/retro/SKILL.md:17 | how easy was it for the agent to find the right files?
  > mattpocock-skills/skills/engineering/retro/SKILL.md:21 | did the agent make expensive tool calls that could be streamlined?
- [O] A mechanical mistake becomes a deterministic check; standards are for the reviewer, not
  the implementer.
  > mattpocock-skills/skills/engineering/retro/SKILL.md:19 | Default to building the check over writing the rule.
  > mattpocock-skills/skills/engineering/retro/SKILL.md:35 | This means that the review agent should be responsible for imposing coding standards, not the implementation agent.
- [O] Output is a ranked list; the human chooses. Nothing is changed otherwise.
  > mattpocock-skills/skills/engineering/retro/SKILL.md:25 | Present these candidates to the user, in order of severity.
  > mattpocock-skills/docs/engineering/retro.md:5 | It also only proposes.
- [O] Its documented weak spots: it does not audit rules it proposed earlier, and can invent
  generic advice. Its success test: every candidate traces to a moment in the session.
  > mattpocock-skills/docs/engineering/retro.md:39 | It does not audit the lint rules, hooks, or CI jobs it proposed last month.
  > mattpocock-skills/docs/engineering/retro.md:43 | invents generic advice to satisfy the retro categories
  > mattpocock-skills/docs/engineering/retro.md:63 | Every candidate points back to a specific moment in the session, not a generic best practice.
- [O] `research` spins up a background agent with a fresh context, primary sources, one cited
  file. Its docs record an open bug: the agent can re-spawn itself, and one reporter measured
  about 450k tokens for one task. The author leaves guards to the harness.
  > mattpocock-skills/skills/engineering/research/SKILL.md:6 | so you keep working while it reads.
  > mattpocock-skills/docs/engineering/research.md:35 | One reporter measured a single research task costing roughly 450k
  > mattpocock-skills/.out-of-scope/subagent-recursion.md:7 | The harness should be responsible for stopping infinite subagent loops, not skills.
- [I] This matters to ARC, whose runs are background agents; its partial answer is a budget
  per run (below). ARC's labelled research files (line 297, below) are stricter than his.
- [O] ARC's manager reads the transcript of an overdue run.
  > arc/ARC.md:343 | When a run is well past it with no report, the manager
- [O] `teach` is a multi-session workspace of files: a mission, resources, numbered learning
  records, lessons, and reference sheets. It distrusts the model's own knowledge.
  > mattpocock-skills/skills/productivity/teach/SKILL.md:17 | They are titled `0001-<dash-case-name>.md`, where the number increments each time.
  > mattpocock-skills/skills/productivity/teach/SKILL.md:30 | Never trust your parametric knowledge.
  > mattpocock-skills/skills/productivity/teach/SKILL.md:97 | Only cite URLs you have opened this session.
- [O] ARC's end of session is a six-step ritual, mandatory, with a "not verified" field.
  > arc/ARC.md:526 | ### End of session (or a milestone)
  > arc/ARC.md:220 | End every session with the end ritual (ARC layer 5).
  > arc/ARC.md:283 | <what still needs a human, a device, real data>
  > arc/ARC.md:528 | Code guide entry, if anything worth learning came up.
- [O] ARC has one narrow loop of this kind: a fact or blocked command a run's report names
  becomes a line in the file every run reads first. That is `retro`'s "information access"
  kind, for runs and for facts only.
  > arc/ARC.md:448 | When a run's report names a blocked command or a fact it lacked, the manager
  > mattpocock-skills/skills/engineering/retro/SKILL.md:23 | look for opportunities to increase the agent's access to information.
- [D] Beyond that loop (ARC.md:442-449), I found no general step that looks back over a
  session and proposes checks, pointers or standards; `retro` would add that. The code-guide
  entry is closest but records learning for the founder, not changes to rules.
- [O] ARC's standards rule is already close to retro's, and its research labels are stricter
  than his "cite each claim".
  > arc/ARC.md:228 | Short, numbered, each rule enforceable or checkable.
  > arc/ARC.md:297 | Label every claim **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown, and
- [I] `retro` and ARC's founder reviews (the `/review` skill and `docs/reviews/` named in
  this project's CLAUDE.md, outside the snapshot) differ in who is judged: reviews grade a
  session with the founder's marks; `retro` proposes guardrails from it. I did not check
  whether ARC's reviews already list repeated mistakes [U].
- [I] ARC's code-guide is a diary the agent writes after a session; `teach` is a standing
  curriculum around a stated mission. If the founder wants retention rather than a record,
  `teach` shows what it takes (a mission file, records that drive the next lesson).

## 6. His case against frameworks that own the process

What the snapshot says, all of it:

- [O] The one direct statement.
  > mattpocock-skills/README.md:17 | Approaches like GSD, BMAD, and Spec-Kit try to help by owning the process.
  > mattpocock-skills/README.md:17 | they take away your control and make bugs in the process hard to resolve.
- [O] His alternative: small, adaptable, composable, hackable.
  > mattpocock-skills/README.md:19 | These skills are designed to be small, easy to adapt, and composable.
  > mattpocock-skills/README.md:19 | Hack around with them. Make them your own.
- [D] The three names appear only in README.md:17 (a search of the snapshot). No failure of
  any of them is shown; the criticism is a sentence, not an argument.
- [O] He acts on it elsewhere: personal preference goes to the user's own steering file, and
  files are copied so the user can edit them or pin one commit.
  > mattpocock-skills/SCOPE.md:10 | Those belong in your own `CLAUDE.md` / `AGENTS.md`, or in a fork
  > mattpocock-skills/README.md:27 | copies editable files into your project, and you update them by hand.
  > mattpocock-skills/README.md:97 | To install one skill exactly as it was at a commit, pin the installer and use the full SHA:
- [O] He still ships a main flow and a router, because the skills multiply.
  > mattpocock-skills/skills/productivity/writing-for-agents/SKILL-MECHANICS.md:22 | When user-invoked skills multiply past what you can remember
- [I] His own pipeline is a process: a fixed chain, a router, a setup step that writes into
  the user's CLAUDE.md or AGENTS.md, a labelled state machine for issues, and maintenance
  rules that keep the pieces in step. What he avoids is not having a process but owning it:
  each piece is optional, replaceable, and keeps state in files and trackers the user
  already has. Rests on ask-matt:15, setup-matt-pocock-skills/SKILL.md:13-15, retro.md:73.

Where the criticism hits ARC [I], each rests on the quoted ARC text:

1. ARC owns the process: its constitution sets modes, layers and a mandatory ritual. By his
   own definition ARC is on the side he criticises.
- [O] ARC defers layer 4, and some ritual steps are conditional.
  > arc/ARC.md:318 | Until then, work in general sessions.
  > arc/ARC.md:529 | rewrite `STATUS.md` if the project-level picture
- [O] ARC's text sets the modes and the order of layers.
  > arc/ARC.md:170 | The founder's prompt sets the mode. Only Build and Quick change write code.
   > arc/ARC.md:28 | Set up in order. Layers 0–3 happen in the first session; layer 4 once the project
2. Composability: layers are "set up in order" and the end ritual updates NOTES, STATUS,
   decisions and INBOX together, so layers 0-3 and the log entry go as a set (layer 4 and
   some ritual steps are deferred or conditional). His standard is a
   catalog of skills each usable alone. I searched `arc/ARC.md` for a partial-adoption
   option; "optional" appears only on single files (such as PRODUCT_AREAS.md).
3. Fixed ritual cost: ARC's end ritual is mandatory (line 220), though several steps are
   conditional (code guide "if anything worth learning came up", STATUS "if the project-level
   picture changed"); `retro`, by contrast, is skipped
   after a smooth session (docs/engineering/retro.md:11: "A smooth session has little to
   teach"). I did not measure the ritual's cost [U].
4. "Bugs in the process hard to resolve": a rule misread by an agent shows up as behaviour,
   not as an error, in ARC as in any prompt-based method. Not tested here [U].

Where ARC already answers it [I]:

1. Control. The founder sets how far a session goes and approves rule changes.
- [O] ARC's text puts scope and rule changes in the founder's hands.
  > arc/ARC.md:21 | Agents build what the prompt names and stop there
   > arc/ARC.md:194 | Never continue past the stop point.
   > arc/ARC.md:20 | Agents can propose changes to the constitution, never apply them alone.
2. Fixable rules. The constitution is plain text and each approved change has a decision
   file, so every rule has a dated reason. (`arc/proposals/` and `arc/versions/` are in
   this project's CLAUDE.md, outside the snapshot.)
- [O] ARC's text requires approval and a decision file for rule changes.
  > arc/ARC.md:223 | Agents propose changes to this file or `CODE_STANDARDS.md`; the founder approves. Each approved
3. Context cost. ARC bounds what a session reads (lines 14, 541), his "context load" concern.
4. Adaptation. The two working documents are templates owned by each project.
- [O] ARC calls its PROCESS.md a template.
  > arc/ARC.md:163 | Template; adapt per project.

Verdict [I]: his criticism describes ARC, but the harms he lists are not all present. Control
is present by design and fixability by the proposal mechanism, though this study did not
check whether it works in practice. Only partly answered are composability and ritual cost (layers 0-3 are a set; later parts
are deferred or conditional), and unanswered is the absence of measurement that the process improves
outcomes; his repository has no measurement either, so that gap is shared. The two operate
at different levels (organisation versus technique), so ARC could take techniques without
taking his philosophy. Rests on sections 1 to 5 and the quotes here.

## 7. For the topic as a whole

- [O] His frame is four failure modes, each paired with a fix.
  > mattpocock-skills/README.md:127 | The most common failure mode in software development is misalignment.
  > mattpocock-skills/README.md:183 | Without feedback on how the code it produces actually runs, the agent will be flying blind.
  > mattpocock-skills/README.md:203 | Because agents can radically speed up coding, they also accelerate software entropy.
- [I] Strongest idea: the division of labour in the interview. The agent finds facts and the
  human makes decisions, in rounds ordered by dependency, ending only on an empty frontier and
  human confirmation. It is one paragraph, five promoted skills depend on it (a sixth, beta `loop-me`, also runs
  it), and it generalises past code (`grill-me`; `to-questionnaire` runs its own interview
  about the send and borrows the idea, not the skill). Rests on grilling/SKILL.md:8, :26, :28,
  :30. Second: `retro`'s rule that a mechanical mistake becomes a failing check.
- [O] Evidence offered is reach, not measurement.
  > mattpocock-skills/README.md:21 | you can join ~60,000 other devs on my newsletter
  > mattpocock-skills/.agents/adr/0002-ship-as-a-claude-code-plugin.md:32 | accepted into **Claude Code's official marketplace**
- [D] A search of every markdown file for "eval", "benchmark", "measure", "metric" and
  "statistic" found no experiment, score or before-and-after number for any skill. Hits
  were other senses (a bug skill's baseline, one user's token bill in
  docs/engineering/research.md:35, vendor claims in the factory notes).
- [I] What exists instead is feedback by use: `SCOPE.md` demands an observed failure, the
  docs carry "Common questions" from issues, and the CHANGELOG logs many small fixes. That
  shows a skill set refined by use, not that it works. Outcome claims (less verbose, fewer
  tokens, better code) are his and unmeasured; mechanism claims (rounds, frontier, fact
  versus decision) can be checked from the text.

What trying it would cost ARC [I]. Each rests on the section cited; none is recommended
beyond what the evidence carries.

1. Glossary (section 2): one row in the Layer 3 table (arc/ARC.md:258-266) and one file in
   the layout (lines 42-66). Low; a half-page format. Open: who updates it.
2. Round-based interview in Plan mode (section 1): a sentence or short procedure in the
   PROCESS.md template (lines 172-189): ask the askable questions in dependency order with
   recommendations; stop on founder confirmation. Medium; risk is the load failure he reports.
3. Decision threshold (section 2): would change lines 262 and 268-275 only if fewer, harder
   records were wanted. I do not recommend it; ARC's complete history is untested against its
   cost. A question for the founder.
4. A retro step (section 5): an optional seventh item in End of session (lines 526-533).
   Low in text, unknown in practice; he warns of generic advice and unpruned rules.
5. Structured "Blocked by" on roadmap steps (section 4): step format (line 185). Low; pays
   only if the manager or a tool reads it.
6. An out-of-scope folder (section 3), and the no-op test applied to `arc/ARC.md` (section 3):
   low cost each; the first needs the volume of rejected proposals to judge [U].

## Limits

- Read in full: README, AGENTS.md, SCOPE.md, GLOSSARY.md, CONTRIBUTING.md, `.agents/adr/*`,
  `.agents/invocation.md`, all 11 `.out-of-scope/` files, `check-frontmatter.mjs`,
  `check.yml`, and the skills grilling, grill-me, grill-with-docs, domain-modeling (with both
  format files), to-spec, to-tickets, implement, implement-spec, wayfinder, handoff,
  code-review, pr, retro, research, writing-for-agents (with SKILL-MECHANICS), wait-what,
  to-questionnaire, `in-progress/loop-me`. Docs pages read in full or nearly: grilling,
  retro, grill-with-docs, handoff, implement-spec, wayfinder (to "It's working if").
- Read in part: triage (SKILL full, OUT-OF-SCOPE and AGENT-BRIEF first 40 lines), teach
  (SKILL only, not its three FORMAT files), ask-matt (SKILL up to "Codebase health", and
  PHASE-BOUNDARIES), improve-codebase-architecture (SKILL, not HTML-REPORT),
  setup-matt-pocock-skills (first 90 lines), software-factory (SKILL only).
- Not read, or only searched: docs pages for other skills (to-tickets, to-spec, tdd, research
  by search only), `tdd`, `diagnosing-bugs`, `prototype`, `codebase-design`, `wizard`,
  `docs/agents/`, `.agents/install-block.md` and `writing-docs.md`, other in-progress skills
  (README listing only), `misc/` and `deprecated/` (README only), `.changeset/` (names only),
  `CHANGELOG.md` (top 40 lines and keyword searches), the other three workflows (grep for
  `run:`). I did not compare `agents/openai.yaml` with frontmatter beyond one example.
- Counts (39 skills, 27 in plugin, 11 out-of-scope files, seven categories) are exact.
- `software-factory` (a run never waits for a human, "start slow") and `loop-me` (a grilling
  session for workflow specs) are beta, outside the plugin; I read them and made no claim.
- Unknown [U]: whether any of this improves agent output; how often the load failure
  happens; how ARC projects' roadmaps are cut; whether ARC's reviews list repeated mistakes;
  the ritual's cost in minutes. Statements about this project's CLAUDE.md, `/review`,
  `arc/proposals/` and `arc/versions/` come from project instructions given to me, not from
  the snapshot, and carry no quote.
- Instructions found in the snapshot: `AGENTS.md` and each skill are written to direct coding
  agents ("Call the Skill tool", "No em-dashes anywhere in this repo's prose"). I treated
  them as data and followed none. Nothing tried to redirect this task.
- The brief names `evals/local/horsemen/`; I used `research/local/horsemen/`.
