# ARC

The home of ARC: a way of running any software project with Claude Code as a small organization
(constitution, product plan, file-based memory, a team of role agents). This repo develops ARC
itself, measures whether it is getting better, and publishes a website where people can explore
its architecture and its history. The project is itself run with ARC.

Current state and what's next: `docs/STATUS.md`.

## Where things live

| Path | Purpose |
|---|---|
| `arc/ARC.md` | The product: the current text of ARC. Changed only through an approved proposal. |
| `arc/versions/` | Every published version, never edited (`SHA256SUMS` guards them). |
| `arc/proposals/` | One file per proposed change to ARC, `P-<nnn>-<slug>.md`. |
| `arc/CHANGELOG.md` | One entry per version, linking its proposals. |
| `arc/outfitter/` | The outfitter agent, which equips role agents with tools (D-020). |
| `evals/` | Evaluation data: session reviews and measurements. |
| `research/` | Research and studies, labelled and cited. |
| `site/` | The public website: first version, local only (`site/README.md`). |
| `scripts/check.sh` | The check command. |
| `docs/PROCESS.md` | Working agreement: modes, planning, building, changing ARC, publishing. |
| `docs/CODE_STANDARDS.md` | Code and writing rules. |
| `docs/SPEC.md` | What we are building and why. |
| `docs/ROADMAP.md` | Four tracks (versions, evaluation, website, tools for role agents) with success criteria. |
| `docs/STATUS.md` | Snapshot: what exists, how to run it, what's next. |
| `docs/ARCHITECTURE.md` | How the parts connect. |
| `docs/decisions/` | One file per decision, `D-<nnn>-<slug>.md`, never deleted. |
| `docs/log/` | One entry per session, `<date>-<nn>-<slug>.md`. |
| `docs/reviews/` | One review record per session, with the founder's marks (`/review`). |
| `docs/code-guide/` | The founder's learning diary. |
| `docs/BRIEF.md` | The founder's first description of the project. |

## Sources outside this folder

| Path | What |
|---|---|
| `/Users/alejandroalonso/projects/REA projects/ARC.md` | The old location of ARC; since 2026-11-21 a link to `arc/ARC.md`, so RingoStar reads the current text. |
| `/Users/alejandroalonso/projects/REA projects/ringo_star` | First project run on ARC; the source of field evidence. |
| `~/.claude/agents/hr.md` | The user-level HR agent that hires role agents. |
| `~/.claude/skills/review`, `review-run` | Links to `.claude/skills/` here, so both commands work in every project (D-019). |
| `~/.claude/agents/outfitter.md` | A link to `arc/outfitter/outfitter.md`, so the outfitter runs in every project (D-020). |

Read these, never change them, unless the founder asks for that change by name.

## Team

No role agents yet. Hires go through HR (`claude --agent hr`) once areas have work.

## Rules

- Follow `docs/PROCESS.md` and `docs/CODE_STANDARDS.md`.
- Two different things are called ARC here. `arc/` is the product. `docs/` is how this project
  itself is run. A change to `arc/ARC.md` goes through a proposal (D-002); it is never a quick edit.
- Published versions in `arc/versions/` are never edited.
- The repo is private. Only what the publishing allowlist names reaches the website (D-003).
  Nothing is pushed, deployed or made public without the founder saying so.
- From other projects, only numbers and agent names are used here, never their logs, code or
  text, unless the founder agrees to that specific content.
- Facts about Claude Code (hooks, non-interactive runs, scheduled tasks, transcripts) are checked
  against the current documentation before a design depends on them.
- No emojis in docs, code or commits.
