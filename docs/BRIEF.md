# Founder's brief

Written 2026-11-15 from the founder's first description of this project. This is the source for
`SPEC.md`. It records intent, not decisions: anything under "Open questions" is still the
founder's to answer.

## What ARC is

ARC is a way of setting up and running any software project with Claude Code so that agents work
much faster than a general session over the whole repo would. Each project runs like a small
organization: a constitution, a product plan, a memory of small markdown files in a fixed folder
layout, and a team of role agents that each own one area. A manager agent keeps the whole project
in view and assigns tasks; an HR agent creates the specialists; the founder talks to the manager
or jumps into any agent's session directly. Agents work alone or in parallel (git worktrees),
document what they did, and every change can be traced and rolled back.

The current text is draft 1 (2026-10-20): `/Users/alejandroalonso/projects/REA projects/ARC.md`.

## Why it exists

The founder tried many ways of organizing Claude Code sessions and project context across
software projects and production systems, and wanted one standard way to keep improving that
process, starting from the most advanced setup they could design. The trigger was RingoStar, a
local Swift app for Mac: one session needed to improve the UI, improve the sound detection engine
and add content. Those three jobs cover most of the repo and need completely different context,
so they became three agents with their own files, notes and history.

## What this project is for

This folder is where ARC itself is developed. Three things happen here:

1. **ARC evolves.** The framework is changed here in a standard, traceable way, so that the path
   from the original `ARC.md` to whatever it becomes can be replayed.
2. **ARC is measured.** We decide how to evaluate ARC and how evaluations turn into improvements.
   The founder's first ideas, to be designed properly:
   - a session reviewer or judge, spawned at a checkpoint (around a commit, a push, or the end of
     a session), that scores how well and how efficiently the session did its task; the scores
     are stored and used;
   - a research agent, run on a fixed schedule, that studies what the best people in the industry
     are doing, runs brainstorming sessions, and proposes improvements.
3. **ARC is shown.** A public website where the founder and other people can see and navigate
   ARC: its architecture, with impressive graphics and 3D, and its history, version by version.
   It should be visually attractive, not a documentation site with a diagram on top.

## Evidence that already exists

RingoStar (`/Users/alejandroalonso/projects/REA projects/ringo_star`) has run on ARC since
2026-10-20 and is the first field project. As of 2026-11-12 it has 6 role agents (manager, audio,
frontend, content, engagement, release), 46 decision files, about 70 commits whose subjects start
with the agent's name, per-agent notes, inboxes and session logs, and a log entry in which ARC
itself was reviewed after the first hire. That is real data for both the evaluation design and
the website.

## Open questions

These shape the setup. The first session asks the founder; nothing below is decided.

- **Home of ARC.** Does this repo become the one home of `ARC.md`, and how do other projects and
  the user-level HR agent (`~/.claude/agents/hr.md`) point at it? RingoStar refers to `../ARC.md`.
- **Versions.** How a change to ARC is proposed, approved, numbered and recorded, so the website
  can show every version and the reason for each change. Draft 1 is the baseline and is kept
  unchanged.
- **Public or private.** ARC says repos are private and nothing is pushed without asking. The
  website is public. What is published: only ARC, or also evaluation data and RingoStar as a
  case study? What must never be published?
- **Website.** Stack and hosting, how much of the site is generated from the repo's files, what
  the first version shows, and the visual direction.
- **Evaluation.** What "ARC got better" means and which measurements show it; which checkpoint
  starts the reviewer; where results are stored; who or what turns them into proposals. Whether
  the measurements cover only this repo or every project that runs on ARC.
- **Research agent.** How often it runs, what it reads, where its output goes, and what it costs.
- **Team.** Which areas of this repo will have role agents, and when.
