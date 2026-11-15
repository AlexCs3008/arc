# Kickoff prompt

Paste everything below the line into a new Claude Code session opened in this folder.
Follow-up prompts for later sessions are at the end.

---

This is the first session of a new project. `CLAUDE.md` has already told you what it is: the home
of ARC, my framework for running software projects with Claude Code as a small organization of
role agents. Here ARC gets developed, measured and shown on a public website. Today is about
understanding and setting up, not building: by the end I want the project set up the ARC way and
a plan I can approve. No website code and no evaluation code in this session.

I care more about you understanding the problem well than about finishing quickly. The setup
will be wrong if it is done from the brief alone, so work in the order below and stop at the two
points where I ask you to.

## 1. Read

Read these in full:

- `docs/BRIEF.md`: what I want and the questions that are still open.
- `/Users/alejandroalonso/projects/REA projects/ARC.md`: ARC draft 1. This is both the thing we
  are improving and the method this project is run with.
- `~/.claude/agents/hr.md`: the HR agent that hires role agents.

Then look at how ARC works in a real project, RingoStar, at
`/Users/alejandroalonso/projects/REA projects/ringo_star`. You are studying the organization,
not the app, so leave `app/` and the research files alone. This is enough:

- `CLAUDE.md`, `docs/PROCESS.md`, `docs/STATUS.md`, `docs/team/ROSTER.md`
- `.claude/agents/manager.md` and one specialist charter, for example `frontend.md`
- for the manager and that specialist: `NOTES.md`, `INBOX.md` and the latest entry in `log/`
- `docs/log/2026-10-20-01-adopt-arc-foundation-memory.md` and
  `docs/log/2026-10-20-03-arc-review-of-manager-hire.md`, where ARC was adopted and then reviewed
- `docs/decisions/D-033-parallel-agents-in-worktrees.md`
- `ls` of `docs/decisions/`, `docs/log/`, `docs/code-guide/` and `git log --oneline`, to see the
  shape and volume of the history without reading it

While you read, note where practice in RingoStar differs from what ARC draft 1 says, and what
that project records that could be measured (rounds of my feedback, "Not verified" items,
handoffs, commits per agent, session length). Both will matter for the evaluation design.

Three parts of this project depend on what Claude Code can do today: starting a reviewer at a
checkpoint, running an agent on a schedule, and reading what a session did and what it cost.
Check the current Claude Code documentation for hooks, non-interactive runs, scheduled agents
and session transcripts before you form an opinion on any of them. Do not rely on memory here.

## 2. Tell me what you understood, then ask

Before creating anything, give me a short report:

- ARC in your own words, in five or six lines, and the two or three places where you think
  draft 1 is weakest or unclear. I want your honest view; that is what this project is for.
- What you found in RingoStar that ARC draft 1 does not describe, or describes differently.
- What Claude Code makes possible for the reviewer, the scheduled research agent and the
  measurements, with the documentation you checked.

Then ask me your questions. `docs/BRIEF.md` lists the open ones; add any you found. For each,
give the options you see, the one you would choose and why, so I can answer with a word where I
agree. Group them so I can answer in one go. Three of them shape everything else, so make sure
they are covered:

- how a change to ARC goes from an observation to an approved, numbered version, with draft 1
  kept unchanged as the baseline, because the website's history view is built from that record;
- what is public and what is not, since ARC's own rule is private repos and no push without
  asking, and the website is public;
- how the repo is divided: the framework text, the website, the evaluation data and the
  research each need a place, and those areas will later become role agents.

Stop here and wait for my answers.

## 3. Set up

With my answers, run ARC's first session checklist (layers 0 to 3) for this repo, adapted to
what this project is. Use ARC's templates as they are where they fit, and tell me where they
did not fit: a place where ARC is awkward to apply to its own home is a finding, so record it.

- Layer 0: git, ignores, the check command, the pre-commit hook, CI, `.claude/settings.json`.
  Choose the stack only as far as my answers settle it. First commit through the hook. Create no
  GitHub repo and push nothing unless I said so in my answers.
- Layer 1: rewrite `CLAUDE.md` as the stable hub (keep its rules unless I changed them), write
  `docs/PROCESS.md` and `docs/CODE_STANDARDS.md`.
- Layer 2: `docs/SPEC.md` from the brief and my answers. `docs/ROADMAP.md` as a plan only, with
  phases that each produce something I can look at, success criteria you can verify yourself,
  and the ones only I can judge marked `**Founder:**`. The look of the website is mine to judge.
- Layer 3: `docs/STATUS.md`, `docs/ARCHITECTURE.md`, a decision file for each decision my
  answers made, the first log entry, and the empty history folders.
- Bring ARC draft 1 into the repo in the way we agreed, unchanged.

The roadmap has to cover three tracks and say how they connect: how ARC changes are proposed
and versioned, how ARC is evaluated (the session reviewer, the scheduled research agent, and
how their output becomes proposals I approve), and the website (what it reads from the repo,
the architecture view, the history view). Plan the first phase of each in detail and the later
ones in a few lines; we will learn too much from the first phases to plan further now.

Do not hire agents in this session. In `STATUS.md`, say which areas look ready for an owner and
which do not yet.

## 4. Stop and report

End with ARC's end-of-session ritual and a review report: what was set up, the checks you ran
and their output, what you could not verify, the judgment calls you made that I may want to
reverse, and the prompts I can type next.

Throughout: change nothing outside this folder. If something outside it needs to change, for
example how RingoStar or the HR agent point at ARC, describe the change and leave it to me.

---

## Later sessions

Typed by the founder once the setup is approved. The exact wording comes from the "Next" list in
`docs/STATUS.md`; these are the expected ones.

- `Plan the evaluation track`: design the session reviewer and the measurements in detail, tested
  first against RingoStar's existing history.
- `Research how other teams structure agent work`: the first run of what becomes the scheduled
  research agent, written to `research/`.
- `Plan the website`: data model generated from the repo, the architecture view, the history
  view, visual direction with references.
- `Implement phase 1`: the first phase of the roadmap, and only that.
- `claude --agent hr`, then `hire a manager`: once the areas are clear.
