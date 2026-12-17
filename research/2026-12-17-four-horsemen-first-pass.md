# The four horsemen of vibe coding: first pass

2026-12-17 · Research · first pass only, to plan a deep dive · sources: each repository's README
and file listing and one gist, read from GitHub today; repository numbers from the GitHub API
today; two web searches for the name "four horsemen" · nothing was installed or run

Labels: **[O]** observed (read in the primary source today) · **[D]** derived · **[I]** inferred ·
**[U]** unknown.

## 1. Which four

- [O] The name comes from a community post, "The 4 Horsemen of Vibe Coding - GitHub Repos!"
  (community.superdatascience.com). The search summary of that post lists: GStack (Garry Tan),
  PStack (Lauren Tan, Cursor), Agent Skills (Matt Pocock), LLM Wiki (Andrej Karpathy). The post
  itself was not opened.
- [O] No repository or gist called "astack" turned up in search. [I] It is the founder's
  shorthand for the Karpathy entry.
- [O] Two different things carry Karpathy's name:
  - `llm-wiki`, a gist by Karpathy himself (75 lines). This is the one in the post.
  - `multica-ai/andrej-karpathy-skills` (first `forrestchang/...`), one `CLAUDE.md` of four rules
    written by Forrest Chang from a Karpathy post. Not by Karpathy. It is the one with the stars.
- [D] Both are small. The deep dive can cover both at little cost.

| Name | Source | Author | Stars | Created | Last push |
|---|---|---|---|---|---|
| gstack | `garrytan/gstack` | Garry Tan (Y Combinator) | 144,570 | 2026-03-11 | 2026-12-17 |
| pstack | `cursor/plugins`, folder `pstack/` | Lauren Tan, "poteto" (Cursor, React core) | 25,883 (whole plugins repo) | 2026-01-23 | 2026-12-17 |
| skills | `mattpocock/skills` | Matt Pocock | 350,477 | 2026-02-03 | 2026-12-17 |
| Karpathy rules | `multica-ai/andrej-karpathy-skills` | Forrest Chang | 241,680 | 2026-01-27 | 2026-04-20 |
| LLM Wiki | gist `karpathy/442a6bf5...` | Andrej Karpathy | [U] | [U] | [U] |

- [O] All numbers in the table are from the GitHub API on 2026-12-17. The gist's metadata call
  failed (HTTP 502) twice.
- [O] A Claude Code port of pstack exists (`michael-denyer/pstack-claude`, 5,694 stars), but the
  upstream now installs in Claude Code directly (`/plugin install pstack@cursor-plugins`), from a
  generated copy under `harness/pstack/`.

## 2. The main idea

- [D] All four do the same thing: they write one experienced person's engineering judgment down
  as plain text files that a coding agent loads, so the agent works the way that person would.
  None of them is a program in the usual sense. The product is the text.
- [D] They differ in where they think agents fail, and so in what they write down:

| | The failure it targets | Its answer | Shape |
|---|---|---|---|
| gstack | You cannot trust what the agent ships | Role-based review and QA gates before the PR, a guard on destructive commands, and public measurement of every skill against the plain model | 67 skills, 10 installed by default, plus hooks and compiled tools |
| pstack | Agents produce volume without quality ("slop") | One entry skill that picks a playbook and holds the agent to engineering principles; proof by running, not by saying | About 60 skills: 1 mode, 22 playbooks, 24 one-rule principle skills |
| Pocock | You and the agent are not aligned; then feedback is missing; then design rots | Small composable skills: be interviewed first, keep a shared glossary, test first, keep modules deep | About 27 skills, split by who may invoke them |
| Karpathy rules | The agent assumes, over-builds and edits what it should not | Four rules always in context | One file, about 66 lines |
| LLM Wiki | Knowledge is re-derived every session | The agent maintains a wiki that compounds; a human curates sources | An idea file, no code |

- [D] Three of the five say they are not "vibe coding". Pocock: "real engineering - not vibe
  coding". pstack: "throughput without quality is not a goal". gstack: "ship agent-written code
  you can trust". The label is the post's, not the authors'.

## 3. Each one, briefly

### gstack

- [O] Slash-command roles. The default ten: `/office-hours`, `/autoplan`, `/plan-ceo-review`,
  `/plan-eng-review`, `/review`, `/qa`, `/gstack-ship`, `/careful`, `/freeze`, `/unfreeze`.
- [O] The loop: `/office-hours` challenges the idea and writes a design doc the later skills
  read; `/autoplan` reviews the plan and brings only taste and scope calls to the human; the
  agent builds; `/review`; `/qa` in a real browser; `/gstack-ship` opens a PR whose body shows
  what was checked.
- [O] It measures itself. A separate repository, `garrytan/gstack-evals`, holds every eval,
  "wins and losses". Methods named in the README: planted bugs in real PRs, sealed held-out PRs,
  preregistration, a plain-model control arm, cost per run next to every result, and a caveat
  list on every number.
- [O] It deletes what loses: `/investigate` and `/cso` were removed after evals showed no gain
  over a plain prompt (`docs/cut-skills.md`).
- [O] Results it reports against itself: the plan reviews "have not shown a measured gain yet";
  on 12 tasks a plain newer model matched the full shipping workflow on 12 of 12 outcomes at 7 to
  11 times less API cost; passive installation of the ten skills scored 82/120 against 83/120
  plain.
- [O] Results it reports in its favour: the review panel caught 78.9% of planted bugs against
  42.2% for one plain read (Opus 5.5), at 2.4 times the cost; the guard caught 930 of 948
  destructive commands in a replay.
- [O] It counts its own context cost: about 2,207 tokens of skill frontmatter at session start,
  in a table checked by CI (`docs/context-bill.md`).
- [O] Optional hooks enforce process: a Stop hook that blocks once when a skill ends without its
  required outputs ("skill contracts").
- [O] It runs parallel "crews" under a coordinator thread (`/captain`), in local worktrees or in
  a hosted product.

### pstack

- [O] One entry point, `/poteto-mode`. It matches the task to one of 22 playbooks (bug fix,
  feature, refactoring, investigation, autonomous run, session pickup, pause safely, opening a PR
  and others), copies the playbook's steps into a todo list verbatim, and calls other skills as
  steps need them.
- [O] 24 principles, each its own short skill, indexed inline by the mode. Examples:
  prove-it-works ("verify against the real artifact, not a proxy, self-report, or 'it
  compiles'"), encode-lessons-in-structure ("a lint, metadata flag, runtime check, or script
  instead of more text"), never-block-on-the-human, guard-the-context-window,
  sequence-verifiable-units, laziness-protocol.
- [O] Skills that improve the system itself: `/correct` mines history for repeated mistakes and
  fixes each "at the highest level that works (architecture, then types, lint, and ci, then
  tests, with docs last)"; `/no-prose` replaces enforceable text with code and drops text that
  "fails blinded ablation"; `/reflect` captures a finished task as a skill edit; `/automate-me`
  drafts a personal mode skill from the user's own transcripts.
- [O] Multi-model work: `/interrogate` has different models try to break a diff and keeps "only
  findings a run proves"; `/arena` runs N parallel attempts; `/swarm` runs N workers and one
  report. A per-role model map is written by `/setup-pstack`.
- [O] No planning skills, on purpose: "i don't believe in planning. the best spec is code."
- [O] A delegate wrapper agent reads the mode in full before any work; "substituting
  `generalPurpose` skips that read and drifts".

### mattpocock/skills

- [O] Stated position: process frameworks (it names GSD, BMAD, Spec-Kit) "take away your control
  and make bugs in the process hard to resolve". These skills are "small, easy to adapt, and
  composable".
- [O] Four failure modes, four fixes: misalignment, fixed by a grilling session (`/grill-me`,
  `/grill-with-docs`); verbosity, fixed by a shared language (`GLOSSARY.md`, plus ADRs for
  hard-to-explain decisions); code that does not work, fixed by feedback loops (`/tdd`,
  `/diagnosing-bugs`); a ball of mud, fixed by design care (`/improve-codebase-architecture`,
  deep modules).
- [O] One structural rule: skills are either user-invoked (they orchestrate; reachable only when
  typed) or model-invoked (they hold reusable discipline). "A user-invoked skill may invoke
  model-invoked skills, but never another user-invoked one."
- [O] The pipeline skills: `/to-spec`, `/to-tickets` (tracer-bullet tickets with blocking
  edges), `/implement`, `/implement-spec` (subagents across the ready frontier), `/wayfinder`
  (work larger than one session, as decision tickets), `/handoff`, `/retro` (improvements to the
  agent's environment after a session).
- [O] One setup skill per repository asks three things: the issue tracker, the triage labels,
  where docs go.
- [O] The repository carries `SCOPE.md`, `.out-of-scope`, `GLOSSARY.md` and a skill on writing
  for agents.

### Karpathy rules (Forrest Chang)

- [O] Four rules: think before coding (state assumptions, ask, push back); simplicity first;
  surgical changes ("every changed line should trace directly to the user's request");
  goal-driven execution (turn a task into a check, loop until it passes).
- [O] Its own tradeoff note: it biases "toward caution over speed".
- [U] No measurement is offered that the file changes behaviour.

### LLM Wiki (Karpathy)

- [O] Three layers: raw sources (never edited), the wiki (written and maintained only by the
  agent), the schema (a `CLAUDE.md` that says how the wiki is kept).
- [O] Three operations: ingest (one source may touch 10 to 15 pages), query (good answers are
  filed back as pages), lint (contradictions, stale claims, orphan pages, missing links).
- [O] Two special files: `index.md` (catalog, read first) and `log.md` (append-only, one
  parseable prefix per entry).
- [O] The claim: people abandon wikis because upkeep grows faster than value; for an agent the
  upkeep costs almost nothing.

## 4. Where they touch ARC

All [I]: first impressions from READMEs set against the section list of `arc/ARC.md` (v0.3).
Each is a question for the deep dive, not a finding.

1. **Different unit.** ARC is a way to organize a project (constitution, product, memory, role
   agents, rituals). The four are packs of on-demand skills. ARC names no skills layer. Is that a
   gap, or the right boundary?
2. **Measurement.** gstack is the nearest thing to ARC's evaluation track, much further along:
   control arm, preregistration, cost per result, a cut list. ARC's planted-flaw studies
   (2026-12-08) use the same idea. gstack's method is the first thing to study.
3. **The warning in gstack's numbers.** Its plan reviews show no measured gain and a plain newer
   model matched its whole workflow at a fraction of the cost. ARC is mostly process text. Which
   ARC layers would survive the same test?
4. **Text against structure.** pstack's encode-lessons-in-structure, `/correct` and `/no-prose`
   say: a rule that can be a lint, a hook or a test should not be prose. ARC's rules are prose.
   gstack's skill-contract hook is one way to enforce a ritual.
5. **Memory.** LLM Wiki's index, log and lint map onto ARC's Layer 3. ARC has the log and the
   decisions; it has no lint pass and no rule that good answers are filed back. Pocock's
   `GLOSSARY.md` is a memory file ARC does not have.
6. **Alignment before work.** Pocock's grilling and gstack's `/office-hours` both put an
   interview in front of the work. ARC's modes say what each request produces, not how the
   request is questioned first.
7. **Human in the loop.** pstack says never block on the human; ARC's plan and propose modes end
   in "then stop". These pull opposite ways. Which is right for a founder who is learning?
8. **One entry point.** pstack routes every task through one mode into a playbook. ARC's mode
   table plays the same part with seven rows and no step lists.
9. **Roles.** gstack's roles are review lenses on one piece of work (CEO, eng, design, QA). ARC's
   role agents own areas and persist. Both may be useful; they are not the same thing.
10. **The critique of ARC's kind.** Pocock argues that frameworks which own the process take
    control away and hide their own bugs. ARC should have an answer to that.
11. **Context cost.** gstack publishes a token bill for what it loads at session start. ARC has
    no such number for its constitution and start ritual.
12. **Self-improvement loop.** pstack's `/reflect`, `/correct` and `/automate-me` and Pocock's
    `/retro` turn sessions into edits of the system. ARC does this through reviews and
    proposals, with the founder approving. Theirs is faster; ARC's is audited.

## 5. Limits of this pass

- [O] Only READMEs, file listings and one gist were read. No skill file, playbook, eval result or
  hook was opened. Every claim in section 3 is the author's own description.
- [O] gstack's numbers are gstack's; none was checked against `gstack-evals`.
- [U] How people use these in practice, and what critics say, was not looked at.
- [U] Whether the post's fourth entry is the gist only was not confirmed on the post itself.

## Sources

- https://github.com/garrytan/gstack (README, root listing)
- https://github.com/cursor/plugins/tree/main/pstack (README, `skills/` listing)
- https://github.com/mattpocock/skills (README, root listing)
- https://github.com/multica-ai/andrej-karpathy-skills (README)
- https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f (`llm-wiki.md`)
- https://github.com/michael-denyer/pstack-claude (repository numbers only)
- https://community.superdatascience.com/c/main-data-science/the-4-horsemen-of-vibe-coding-github-repos
  (search summary only)
