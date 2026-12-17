# ARC

How every project is set up and run with Claude Code. Status: **draft 1** (2026-10-20).

ARC is an engineered harness for agentic work: a fixed way to build a project with agents in
checked steps and to keep a record of what was built, what was decided and what is true now.
It is meant for a project of any size. ARC is text that agents read, not enforcement: only
what a project's check command tests is certain to hold.

The idea: each project runs like a small organization. You are the founder. The project has a
constitution (how we work), a product (what we build), a memory (what happened and what's true now)
and a team of specialist agents, each owning one area. You pick who you work with when you open a
session, and that session starts briefed and narrow.

---

## Principles

1. **Small, bounded context.** A session reads a short, fixed set of files, never "everything".
2. **Snapshots are rewritten, history is appended.** Things that change are single short files,
   rewritten in place. Things that accumulate are folders of small dated files, never read in full.
3. **Verify, and say what wasn't verified.** Every piece of work has checks the agent runs itself;
   every log entry says what was *not* verified.
4. **One owner per area.** Agents change only what they own and hand off the rest.
5. **The founder approves the rules.** Agents can propose changes to the constitution, never apply them alone.
6. **The founder decides how far.** Agents build what the prompt names and stop there; no code in
   discuss, research or plan sessions.
7. **Never push without asking.** Repos are private.
8. **No emojis** in docs, code or commits.

## The layers

Set up in order. Layers 0–3 happen in the first session; layer 4 once the project has enough
context to scope areas; layer 5 is how every session runs.

| # | Layer | What | When |
|---|---|---|---|
| 0 | Foundation | git, private GitHub repo, checks, pre-commit hook, CI, Claude settings | first session |
| 1 | Constitution | `CLAUDE.md`, `PROCESS.md`, `CODE_STANDARDS.md` | first session |
| 2 | Product | `SPEC.md`, `ROADMAP.md`, optional `PRODUCT_AREAS.md` | first session |
| 3 | Memory | `STATUS.md`, `ARCHITECTURE.md`, decisions, logs, code guide | first session, then always |
| 4 | Organization | role agents hired by HR, roster, per-agent notes/inbox/log | when areas are clear |
| 5 | Rituals | start, end, handoff, parallel work | every session |

## Project layout

```
CLAUDE.md                        hub: what the project is, where things live (stable, < 80 lines)
lefthook.yml  .gitignore  .gitattributes  .github/workflows/check.yml
.claude/
  settings.json                  permissions (git push → ask)
  agents/<name>.md               role agent charters
docs/
  PROCESS.md                     working agreement
  CODE_STANDARDS.md              code rules
  SPEC.md                        what and why
  ROADMAP.md                     phases with verifiable success criteria
  PRODUCT_AREAS.md               optional: long-term ladders per area
  STATUS.md                      snapshot: built, how to run, next      (rewritten, < 80 lines)
  ARCHITECTURE.md                snapshot: design and boundaries        (rewritten)
  decisions/D-001-<slug>.md      one file per decision
  code-guide/<date>-<nn>-<agent>-<slug>.md   one entry per session (your learning diary)
  log/<date>-<nn>-<slug>.md      sessions run without a role agent
  team/
    ROSTER.md                    who is hired, what they own, status
    <agent>/
      NOTES.md                   the area's snapshot: state, open threads, next (rewritten, < 60 lines)
      INBOX.md                   handoffs from other agents; cleared when picked up
      log/<date>-<nn>-<slug>.md  one entry per session
research/<date>-<topic>.md       research and evidence (labelled, cited)
```

Dates are `YYYY-MM-DD`; `<nn>` numbers the entries of one day (01, 02, ...) so the latest is
always last when sorted. Slugs are 2–5 lowercase words with dashes.

---

## Layer 0 · Foundation

Goal: from the first commit, every change goes through the same checks.

### Steps
1. `git init`, `.gitignore`, `.gitattributes` (`* text=auto eol=lf`). Before the first commit,
   check what would be published: no secrets, no screenshots of the whole screen, and no
   third-party content (REA page captures, exported scripts stay local and ignored).
2. Stack setup and checks (recipes below). Each check is a dev dependency, and one command runs
   them all: the **check command** (e.g. `npm run check`, `scripts/check.sh`).
3. Pre-commit hook with lefthook: format staged files, then run the fast checks (format, lint,
   types, unit tests) for the part that changed. End-to-end tests run in `check`, not the hook.
4. CI: `.github/workflows/check.yml` runs the check command on every push and pull request.
5. `.claude/settings.json`: allow the check commands and the usual read-only git commands; put
   `git push` under `ask`.
6. First commit (through the hook), then `gh repo create <name> --private --source . --remote origin`.
   No push until the founder says so.

### Check matrix

| Check | Python | TypeScript | Swift |
|---|---|---|---|
| Format | `ruff format` | Prettier | swift-format |
| Lint | `ruff check` | ESLint | SwiftLint |
| Types | pyright | `tsc` | the compiler |
| Unit tests + coverage | pytest + pytest-cov | vitest | swift test (+ coverage) |
| End to end (the app path, below) | Playwright | Playwright | a test target on the app itself |

### The app path
The check command also drives the app itself, not only its libraries: its screens, controls
and settings, through the app's own target, the way the founder uses them. The test target
for this is set up in layer 0, so no step waits for one. Where the real path needs something
only the founder has (a device permission, hardware, an account), the project keeps a
stand-in an agent can run (a recorded input in place of a live device) and lists what the
stand-in does not cover. Those items become `**Founder:**` criteria of the step that needs
them, written when the step is planned, and the report says they were not verified.

### Recipes
- **Python:** `uv init --bare --python 3.12`, `uv python pin <version>`, `uv add --dev ruff pytest pytest-cov`.
  Run everything through `uv run`. Clone: `uv sync`.
- **Node / TypeScript:** `npm init -y`, `npm pkg set type=module`, `npm pkg set private=true --json`,
  `npm install -D typescript eslint prettier vitest lefthook`. `prepare` script runs `lefthook install`.
  Pin exact versions with `-E` when tools depend on each other. Clone: `npm install`.
- **Swift (SwiftPM, works with Command Line Tools only):** `swift package init`. Format and lint
  with `swift format`, bundled with Swift 6; no SwiftLint. `.swift-format` from
  `swift format dump-configuration`, set to the project's indentation and line length. Check
  command `scripts/check.sh`: `swift format lint --strict -r Sources Tests Package.swift`,
  `swift build`, tests. Without Xcode, `swift test` needs the Testing framework path
  (`-F /Library/Developer/CommandLineTools/Library/Developer/Frameworks` plus rpaths; see
  Ringo_star `app/scripts/test.sh`). Hook: `brew install lefthook`, `lefthook install` once per
  clone; job 1 runs `swift format format -i {staged_files}` with `stage_fixed: true`, job 2 the
  check command. CI: `macos-latest` running the check command on push to main, pull requests and
  manual runs (macOS minutes count 10x on private repos; pushes are rare anyway).
  Reference setup: Ringo_star.
- Full walkthrough for Python + Node: `AI Forward Deployed Engineer/undercover/guides/14_setting_up_a_project.md`.

### `.claude/settings.json` (starting point)
```json
{
  "permissions": {
    "allow": ["Bash(<check command>)", "Bash(git status)", "Bash(git diff:*)", "Bash(git log:*)",
              "Bash(git add:*)", "Bash(git commit:*)"],
    "ask": ["Bash(git push:*)"],
    "deny": ["Bash(git commit --no-verify:*)", "Bash(git commit -n:*)"]
  }
}
```

---

## Layer 1 · Constitution

### `CLAUDE.md` (the hub, stable)
Loaded in every session, so keep it short and rarely changed. Current state lives in `STATUS.md`.
```markdown
# <project>
<2–3 sentences: what it is, who it's for, the long-term direction.>

## Where things live
<table: path · purpose — the layout above, trimmed to what exists>

## Team
Role agents: `claude --agent <name>`. Roster: `docs/team/ROSTER.md`.

## Rules
- Follow `docs/PROCESS.md` and `docs/CODE_STANDARDS.md`.
- <2–5 project-specific hard rules, e.g. "never enable voice processing (D-002)">
```

### `PROCESS.md` (the working agreement)
Template; adapt per project.
```markdown
# Process

<How to install, run, and the check command, in 2–3 lines.>

## Modes
The founder's prompt sets the mode. Only Build and Quick change write code.

| Founder says | Mode | Output |
|---|---|---|
| "Let's brainstorm X" | Discuss | Ideas into the agent's NOTES or as dated notes in the roadmap |
| "Research X" | Research | `research/<date>-<topic>.md`, labelled and cited |
| "Plan X" | Plan | Roadmap phases with criteria and "Decisions for your review"; then stop |
| "Implement phase 2", "phases 2 to 4", "next step" | Build | Phases built, checked, committed; stop where the prompt says |
| "Fix X", "change X" | Quick change | A small change outside the plan, checked and committed |

## Planning
Write the plan into `docs/ROADMAP.md`. If an agent owns the roadmap (usually the manager), plan in
that agent's session; other sessions only tick their own criteria and add a "What changed" list.
Split it into phases, each building on the last. Once there is a team, every step names one owner
from the roster (`S1 · audio · strum detection`); a step that would need two owners is split in two,
and dependencies are written as order ("S2 after S1"). Give each phase success criteria as checkboxes:
- criteria the agent verifies itself: tests, commands and their output, API responses, screens
  checked in the browser or rendered off-screen;
- criteria only the founder can check, marked `**Founder:**` (real-device use, feel, look, taste).
List the choices you made that the founder may want to change under "Decisions for your review".

## Building
The founder decides how far the agent goes. Build exactly the phases or steps the prompt names; if
it names none, build one and stop. For each phase: build it with tests, check every agent criterion
and fix what fails, tick them, commit through the hook. Never continue past the stop point.

At the stop, give a review report:
1. **Built:** what was built, in 2-4 lines.
2. **Checks:** each agent criterion, passed or failed, with the evidence.
3. **Your check:** exact steps for each `**Founder:**` criterion (what to run, where to click).
4. **Judgment calls:** decisions made along the way that the founder may want to reverse.

Founder feedback is worked in rounds ("Feedback round 1, 2, ..." in the log). A `**Founder:**`
criterion is ticked only when the founder accepts it.

When blocked: if the only way forward breaks a rule (lower a threshold, change the scope, edit
another agent's area), stop and ask. If a reasonable choice exists, make it, record a decision, and
list it under "Judgment calls".

## Rules
- Add tests with every change. Tests never call paid services or models; use stubs.
- Commit each checked change. Never `--no-verify`. Never push without asking.
- Commit subjects start with the agent's name (`frontend: strum bubbles on every exercise`);
  general sessions use no prefix.
- Never lower a threshold, disable a rule or exclude a file to get a green run. Stop and ask.
- Run the check command before handing work over.
- Stay in your area (see your charter). Other areas get a handoff, not an edit.
- General sessions (no agent) do cross-cutting work the founder asks for directly: setup, reviews,
  rule changes, fixes spanning several areas. Once an area has an owner, its feature work goes to
  that agent; a general session asked for it says which agent owns it.
- End every session with the end ritual (ARC layer 5).

## Changing the rules
Agents propose changes to this file or `CODE_STANDARDS.md`; the founder approves. Each approved
change gets a decision file.
```

### `CODE_STANDARDS.md`
Short, numbered, each rule enforceable or checkable. Starting set:
```markdown
1. Keep it simple; don't overcomplicate.
2. Comments only when necessary.
3. Be concise: short README, no emojis.
4. Avoid overly defensive code; handle exceptions only when necessary.
5. <tooling rule, e.g. always `uv run`, never `python3`>
6. <type rule, e.g. TypeScript strict, never `any`>
```
Agent charters add area-specific standards on top; they never contradict these.

---

## Layer 2 · Product

- **`SPEC.md`**: what we're building and why, from the user's or client's side: today's situation,
  the goal, what people need to see, rules, and "not for now". Rarely changes.
- **`ROADMAP.md`**: phases in order. Each phase: goal, steps, success criteria as checkboxes
  (`[ ]` todo · `[~]` in progress · `[x]` done), with founder-only criteria marked `**Founder:**`
  (see PROCESS, Planning). Founder ideas go in as dated notes under the phase they belong to. When
  a phase is built differently from the plan, add a short "What changed" list. Once a manager is
  hired, it owns this file, `SPEC.md` and `PRODUCT_AREAS.md` (layer 4).
- **`PRODUCT_AREAS.md`** (optional, for products that grow for a long time): each area as a ladder
  of ~5 levels, each usable on its own, with `◀ now` on the current level. A "season" moves every
  area up one level. Areas are natural candidates for role agents.

---

## Layer 3 · Memory

| File | Kind | Rule |
|---|---|---|
| `STATUS.md` | snapshot | What's built, how to run it, open issues, **Next** (as prompts). Rewritten; < 80 lines. |
| `ARCHITECTURE.md` | snapshot | Current design, module boundaries, contracts. Updated when design changes. |
| `decisions/` | history | One file per decision, never deleted. Listing the folder is the index. |
| `code-guide/` | history | One entry per session. The founder's learning diary. |
| `log/` | history | Session entries for sessions without a role agent. |
| `team/<agent>/` | both | The agent's own memory (layer 4). |
| `research/` | history | Dated topic files with labelled, cited evidence. |

### Decision file `decisions/D-<nnn>-<slug>.md`
```markdown
# D-021 · 2026-10-19 · <decision in one line>
- **Why:** <the problem and evidence>
- **Decision:** <what we do>
- **Consequences:** <what follows, what's ruled out>
- **Supersedes / Superseded by:** <D-xxx, if any>

A decision that replaces or narrows an older one adds "Superseded by" to the older file.
```

### Log entry `<date>-<nn>-<slug>.md`
```markdown
# <date> · <what this session was about>
- **Founder:** <what you asked for or said, feedback>
- **Done:** <what changed, with file names>
- **Verified:** <checks run and results>
- **Not verified:** <what still needs a human, a device, real data>
- **Next:** <the next concrete step>
```

### Code guide entry `code-guide/<date>-<nn>-<agent>-<slug>.md`
Use `general` when there's no agent. One or a few notes, each:
```markdown
## <topic>
- **What:** <the technique or fact, in plain words>
- **Why it matters:** <the bug it avoids, the trade-off>
- **Dig deeper:** <docs, articles, search terms>
```

### Research files
Label every claim **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown, and
cite the evidence (REA evidence IDs, files, URLs). Decisions link to the research they rest on.

### Claude's saved memory
Claude Code also keeps its own notes per project folder (`~/.claude/projects/<path>/memory/`).
They live outside the repo, so they hold only the founder's preferences (taste, level, how they like
to work) and pointers to the docs, never project facts that the docs already record. When docs move
or are renamed, update the pointers there too; stale pointers send every new session to files that
no longer exist.

---

## Layer 4 · Organization

### Role agents
A role agent owns one area of the project: frontend and look, the LLM/AI work, engagement,
feature brainstorming, and so on. It's defined by a **charter** in `.claude/agents/<name>.md` and
started with `claude --agent <name>`. The same file can also be used as a subagent from another
session.

Hire an agent when an area has enough context to scope it: real files it owns, docs it needs, a
way to check its work. Until then, work in general sessions.

### First hire: the manager
A manager keeps the whole project in view and talks with the founder about direction. It owns
`ROADMAP.md`, `PRODUCT_AREAS.md`, `SPEC.md` and direction decisions; it works only in Discuss,
Research and Plan modes and never builds. It hands an agreed task to its owner in one of two
ways: an item appended to the owner's INBOX, picked up when that agent next starts, or a run,
when the founder says so ("start the agents", "send S3 to audio"; see Running agents).
Unowned tasks go into the roadmap and its NOTES as "Unassigned". It suggests new hires when an
unowned area keeps collecting work. Reference charter: Ringo_star `.claude/agents/manager.md`.

**Team view, at constant cost.** For "where are we", the manager reads the header of every
agent's NOTES.md (4 lines each) and `git log --oneline` since its last log entry (commit subjects
carry the agent's name). It opens a full log entry only when a header or commit raises a question.
Its reading grows with how much happened, not with how many agents there are.

### Running agents
A run is a role agent started from the manager's session for one agreed task (a roadmap step,
or a fix the founder asked for): the Agent tool with the agent's name. It runs in the
background, so the founder keeps talking with the manager. It does not see the manager's
conversation; it knows what its charter, its reading and the task tell it. It works in its own
git worktree and branch, merged one at a time (layer 5, Parallel work), stops where the task
says, and hands a report back to the manager. The founder can open a run and type into it. A
run that stops before its report (a usage limit, an error) is resumed with a message to it
that says where it stopped; it is not started again. The manager does not watch a run
while it is inside its budget. When a run is well past it with no report, the manager
reads the last steps of the run's transcript and tells the founder what it is doing and
whether to let it go on.

**The task.** A run's task carries what the run would otherwise have to find or guess, and
leaves how to build it to the run:
- the step and where to stop;
- a budget, as one line `Budget: <n> minutes`: the manager's estimate of the run's working
  time. For work that may not end (finding a fault, tuning toward a number) the task also
  says what happens at the budget: commit what is checked, report what was tried and what
  is known, and stop. A fault the run cannot make show is reported as that, not fixed
  blind;
- what done means, with numbers where the criterion is measured ("under 200 ms on the
  reference file", not "fast");
- the files, docs and decisions to read first, by path, starting with `docs/team/RUNS.md`;
- what the step depends on. A step that needs work another agent has not merged yet (a test
  target, a spec) starts after that work is merged;
- commit points: each checked piece is committed, so a run that stops leaves its work committed.

**How many at once.** The manager may start as many runs at once as there is independent
work: steps that do not need each other's results and do not change the same files. Runs draw
on the same plan limits as the session that starts them, and the 5-hour and weekly limits are
shared by every session on the founder's account and by claude.ai. When a usage limit stops
runs, the manager tells the founder which runs stopped, what each left uncommitted and when the
limit resets, and resumes them after the reset.
Independent work still shares one machine. The manager starts no more runs at once than
the machine carries without checks failing or queueing longer than they run. A check that
fails while other runs are working is run again alone before the failure is called flaky
or anyone is sent to fix it. A project whose runs work side by side gives its check
command a lock for the machine, so two full checks never run at once: a second one waits
its turn and says who holds the lock.

**Which model.** A run started without a model runs on the manager's own. So the manager
chooses a model for every run it starts, by how demanding the step is: for example `opus` for
a complex step, `sonnet` for routine work, `haiku` for mechanical work. The choice and its
reason go in one line of the task. (The `model` of the Agent call outranks the charter's
`model` field, and a resumed run keeps it.)

**Before passing it on.** When a run reports, the manager checks before telling the founder:
the run's commits are on the main branch, the check command passes there (run by the manager),
and the change the founder will meet first is looked at the way the founder will meet it (a
render, the page, the app path). Its message to the founder says, for each run, what the
manager checked itself (the command, or what it looked at), what it repeats from the run's
report without checking, and what nobody has checked, with the steps for the founder.

### Charter recipe
```markdown
---
name: <name>
description: <one line: what it owns; used to pick it and to delegate to it>
tools: <optional: restrict tools if the role needs fewer>
model: <optional>
---
# <Name>

## Mission
<One paragraph: the area and what "good" means for it.>

## Owns
<Paths and docs it may change.>

## Reads at start
`docs/STATUS.md`, `docs/team/<name>/NOTES.md`, `docs/team/<name>/INBOX.md`, the latest entry in
`docs/team/<name>/log/`, plus <1–3 area docs, e.g. BRAND.md>.

## Modes
<Optional: restrict modes, e.g. "Discuss, Research and Plan only; never Build" for a manager.>

## Off-limits
<What it must not change, and who owns it instead.>

## Standards
<Area-specific rules on top of CODE_STANDARDS.md.>

## Done means
<How it verifies its work: tests, screenshots, commands, evals. Work the founder will meet in
the app is driven through the app path (layer 0) before it is reported done.>

## Handoff
Work outside this area goes as a dated item in the owner's `INBOX.md`, not as an edit.
```

### Agent memory `docs/team/<name>/`
- `NOTES.md`: the area's snapshot, rewritten at the end of every session. It starts with a fixed
  4-line header, which is all other agents (and the manager) read:
  ```markdown
  # <Agent> notes
  Updated: <date>
  Now:     <one line: the state of the area>
  Next:    <one line: the next step, as a prompt>
  Needs:   <one line: what it waits on (founder check, another agent), or "nothing">
  ```
  Below the header: open threads, backlog ideas, and the full **Next** list (prompts the founder can
  type, e.g. "Implement S5"). Project-level items (what's waiting on the founder, the project's
  next steps) stay in `STATUS.md`; NOTES points there instead of copying them.
- `INBOX.md`: items from other agents, one line each:
  `- <date> · from <agent> · <task> (why: <one line>; ref: <roadmap step or D-xxx>)`.
  The owner reads it at start, moves accepted items into NOTES or the roadmap, and clears them.
  Under 6,000 characters: an item that needs more points to a file.
- `log/`: one entry per session, same template as layer 3.
- `docs/team/RUNS.md` (one for the team, kept by the manager, under 25 lines): what every
  run needs to know about the place it works in, and nothing about any step. Where a run
  may work and what is blocked (its worktree; commands in the main checkout are refused);
  where shared data and scratch files are reached from a worktree; what the commit hook
  runs, so nothing is run twice; how to wait for a long command (start it in the
  background and go on when it reports; no sleep loops, no polling); tests known to fail
  under load. When a run's report names a blocked command or a fact it lacked, the manager
  adds the line.

### `ROSTER.md`
```markdown
| Agent | Owns | Hired | Status |
|---|---|---|---|
| frontend | app UI, theme, BRAND.md | 2026-10-20 | active |

Unowned areas (everything else) are worked in general sessions.
```
Ownership in the roster must not overlap. When the whole codebase is owned, list what no agent owns
(the founder's constitution files, HR's charters and roster) and what every session shares
(`STATUS.md`, `log/`, `decisions/`, `code-guide/`), and say who owns new files: a new test file
belongs to the owner of the code it tests, and any other new file to the agent whose step created
it. Write ownership as folders or name patterns where the code allows (`Sources/Core/Billing*`),
so a new file falls under a row by itself. Where it does not, the agent adds its new file to its
own row in the same commit; that is the one change to the roster an agent makes without HR.

Tools are not restricted by default: role agents are full working sessions, and tool limits can't
scope an agent to paths. Ownership is enforced by the charter. The `model` field is left out
unless there's a reason. Write `description` as a trigger ("Use for anything about ..."), so the
agent is easy to pick and other sessions delegate to it correctly.

### HR agent (user level: `~/.claude/agents/hr.md`)
Available in every project; only creates and maintains agents. It doesn't set up projects, change
the constitution or touch product code. Start it with `claude --agent hr`.

**Hire** ("hire a frontend agent"):
1. Read first: ARC.md layer 4, `CLAUDE.md`, `STATUS.md`, `ROSTER.md`, existing charters, and the
   area's code and docs. With no agents yet, suggest a manager as the first hire.
2. Draft first: show the full charter, assumptions marked, then ask only about the gaps (at most 5):
   mission, owns / off-limits, done means, standards and taste, name.
3. Overlap check: if the area overlaps an existing agent's "Owns", propose narrowing one of them
   before writing anything.
4. On approval, write: the charter, `docs/team/<name>/` (NOTES with the 4-line header and a short
   first picture of the area, empty INBOX, `log/`), the roster row, and the team pointer in `CLAUDE.md`.
5. Hand over: "Run `claude --agent <name>` and say `Onboard`."

**Onboarding** (the new agent's first session): study the area in depth, write a full NOTES.md,
draft any missing area doc with the founder (e.g. `BRAND.md` for a frontend agent), first log entry.

**Advise** ("I want the app to be more engaging"): propose roster changes (hire, split, merge,
retire) with one line of reasoning each. Write nothing until the founder approves.

**Hiring plan** (optional, `docs/team/HIRING_PLAN.md`): briefs for future hires (mission, owns,
reads, off-limits, standards, done means, first work), in hiring order, cut along the code so every
path has one owner. HR starts its draft from the brief and marks the role hired. Reference: Ringo_star.

**Review** (on request): check for overlapping or overgrown charters and propose fixes.
Retiring: charter moved to `docs/team/<name>/retired-charter.md`, roster status `retired`,
memory kept.

---

## Layer 5 · Rituals

### Start of session
- **As an agent** (`claude --agent <name>`): CLAUDE.md and the charter load by themselves; the
  agent reads its "Reads at start" list before anything else.
- **General session:** read `STATUS.md` and the latest entry in `docs/log/`.

Then the briefing, set by the founder's first message:
- a greeting or "brief me": the full briefing, then wait;
- a task: a 2-line briefing (where we are, anything waiting on the founder), then the task in the
  mode the prompt sets.

Full briefing, at most 8 lines; lines with nothing to report are left out:
```
<Agent> · <project> · <date>
Where we are:   <from NOTES.md, or STATUS.md in a general session>
Last session:   <date, topic; its "Not verified" items, from the latest log entry>
Changed since:  <commits touching the agent's owned paths since its last log entry (git log)>
Inbox:          <items in INBOX.md>
Waiting on you: <unticked **Founder:** criteria and open judgment calls>
Next:           <prompts the founder can type, from the Next section of NOTES.md>
```

### End of session (or a milestone)
1. Log entry (the agent's `log/`, or `docs/log/` for general sessions).
2. Code guide entry, if anything worth learning came up.
3. Rewrite the agent's `NOTES.md`, header first; rewrite `STATUS.md` if the project-level picture
   changed.
4. Decision file for every new decision; tick roadmap checkboxes.
5. Handoffs into the owners' `INBOX.md`.
6. Commit the docs with the work (subject prefixed with the agent's name).

### At a milestone: read the memory for faults
Before a version, a release, or a phase the founder accepts, one session reads `CLAUDE.md`,
`STATUS.md`, `ARCHITECTURE.md` and `SPEC.md` against the code, the decisions and each other,
and fixes or lists what it finds: a claim something newer has overtaken, two files that
disagree, a path or number that leads nowhere, a "Not verified" item never closed, a
founder's box open for more than two weeks. What a script can find (a missing path, a
number with no file) belongs in the check command.

### Parallel work
Two agents at once each work in their own git worktree and branch. Merge one at a time; the
second rebases and re-runs the check command.

### Keeping it small
- The check command fails on a snapshot or an inbox over its limit.
- Snapshot over its limit → move detail into a log entry, decision or research file.
- Inbox over its limit → clear what was picked up; the item's detail goes to a file.
- History files are never read in full; read the latest entry or `ls` the folder.
- Across agents, read NOTES headers and commit subjects, not logs (the manager's team view).

---

## First session checklist

Use this list when starting a new project with Claude:

- [ ] Layer 0: git, ignores, stack setup, check command with the app path and the size
      limits, lefthook, CI,
      `.claude/settings.json`, first commit, private GitHub repo (no push without asking)
- [ ] Layer 1: `CLAUDE.md`, `PROCESS.md`, `CODE_STANDARDS.md`
- [ ] Layer 2: `SPEC.md` from the founder's brief; `ROADMAP.md` (plan only, no code)
- [ ] Layer 3: `STATUS.md`, `ARCHITECTURE.md` (even if one paragraph), empty `decisions/`,
      `code-guide/`, `log/`, `research/`; first log entry
- [ ] Layer 4: later, through HR, once areas are clear

## Adopting ARC in an existing project

1. Layer 0 first: commit the project as it is, then git, checks, hook, CI, fixing whatever the new
   checks find.
2. Split existing docs to match layer 3: big append-only files become folders of entries;
   current-state blocks move into `STATUS.md`. Update the pointers in Claude's saved memory.
3. Layer 1: `PROCESS.md`, `CODE_STANDARDS.md`, `CLAUDE.md` as the hub.
4. Layer 2: `SPEC.md` (write it with the founder if missing), `**Founder:**` criteria in the roadmap.
5. Layer 4 through HR: the manager first.

---

## Open for refinement
- Nothing open. Refine as projects use it.
