# Architecture

Code so far: the check command, the RingoStar study, the session reviewer and the first version of
the website (W2, local only).

## Areas

| Area | Holds | Written by | Read by |
|---|---|---|---|
| `arc/` | ARC's text, versions, proposals, changelog | the proposal process | the site generator; other projects |
| `evals/` | Measurements and session reviews, as data with schemas | scripts and the reviewer | proposals; the site generator |
| `research/` | Studies and research, as cited prose | research sessions | proposals |
| `site/` | The website | site sessions | the public |
| `docs/` | How this project is run | every session | every session |

## Flow

1. A study, a session review or a research run produces an observation.
2. An observation becomes a proposal in `arc/proposals/`.
3. The founder approves; a new version is published in `arc/versions/` with a changelog entry.
4. A generator reads only the allowlisted paths and writes the content files the site is built from.
5. The site is deployed to Vercel on the founder's word.

## Boundaries

- `arc/versions/` is append-only. `scripts/check.sh` compares every version with its recorded
  checksum and requires `arc/ARC.md` to equal the newest version.
- The site never reads the repo directly. The generator and its allowlist are the only way
  content becomes public (D-003). The allowlist is D-012 (proposed in W1).
- Other projects are read, never written. What is stored from them is numbers and agent names.
- The session reviewer runs as a separate non-interactive run, started only by the founder's command (D-011).

## The session reviewer

Part of ARC, versioned in `arc/reviewer/` (D-009). Two steps, both by hand for now:

1. `node scripts/session-digest.mjs <transcript.jsonl> <set>` writes
   `evals/local/<set>/digests/<id>.txt`: the six measurements, then the founder's prompts `[F]`,
   the agent's messages `[A]` and one line per tool call `[T]`, shortened to fit 40,000 tokens.
2. `node scripts/review-session.mjs <id> <set> [model]` pipes the digest to:

   ```
   claude -p --safe-mode --tools "" --no-session-persistence --model sonnet \
     --system-prompt <arc/reviewer/PROMPT.md> --output-format json \
     --json-schema <arc/reviewer/review.schema.json> --max-budget-usd 0.5
   ```

   run from the system's temporary folder. `--safe-mode` starts Claude Code with CLAUDE.md,
   skills, plugins, hooks and MCP servers off, so the reviewer cannot start a hook (or itself)
   and reads none of this project's memory; `--tools ""` leaves it no tools. Basis: `claude --help`
   of the installed version 2.1.325, read on 2026-11-15.

At the end of a session the same two steps run as one command, `/review`
(`.claude/skills/review/`): `scripts/review-here.mjs` finds the running session's transcript by its
id, leaves the review step itself out, runs the reviewer and saves a record in the project's
`docs/reviews/` (shape: `arc/reviewer/record.schema.json`); `scripts/mark-review.mjs` adds the
founder's rating, fairness mark and note (D-010). Transcripts are read through `loadTranscript`,
which drops attempts the founder resubmitted.

Agent runs (reviewer v0.3). Claude Code saves each agent a session starts under that session:
`<session id>/subagents/agent-<id>.jsonl` with a `.meta.json` naming the agent and the tool
call that started it (code.claude.com/docs/en/sub-agents, read 2026-11-16).
`scripts/lib/runs.mjs` reads them. In the digest of the session that started them, each run is
an `[R]` block: its numbers, the task, later messages, and the report it handed back. A run is
reviewed by itself only when the founder asks: `/review-run` (`.claude/skills/review-run/`,
`scripts/review-run.mjs`) builds the digest of the run's own transcript, where the manager's
words are `[M]` lines, and saves a record with `parent` and `run`. The same documentation says
skills typed with a run's transcript open go to that run's agent, so `/review` typed there
reviews the run (written into the skill, not yet tried).

For the trial on past sessions, the full review, with its answers in words, is saved in `evals/local/<set>/reviews/`. Only the
scores, the reviewer version, the model and the cost go to `evals/<set>/reviews.json`.
`evals/local/` is ignored by git; the scripts refuse to write digests or full reviews anywhere else.

## The check command

`scripts/check.sh`: snapshot size limits (`CLAUDE.md` and `STATUS.md` under 80 lines, each
`NOTES.md` under 60), published versions unchanged and recorded, `arc/ARC.md` equal to the newest
version, no emojis in any tracked or new file, the script tests pass, and every data file in `evals/` matches
the schema next to it; the site's content is current, matches its schemas and leaks nothing; the
site's type check, lint, format check and build pass (`npm --prefix site run check`). The
pre-commit hook runs the site's checks only when files in `site/` are staged; CI always runs them.

## The website (first version built in W2; not deployed)

```
allowlisted files --scripts/site-content.mjs--> site/content/*.json --Next.js build--> Vercel
 (D-012)              (tests, leak check)        (committed, D-014)    (site/, D-005)
```

### The allowlist
`site/allowlist.json`, approved by the founder (D-012). Each entry is a path pattern and the
decision that added it; redactions are exact-string rules with a file pattern and a reason; the
deny list names private folders the leak check looks for. Entries:
`arc/versions/v*.md`, `arc/CHANGELOG.md`, `arc/proposals/P-*.md`, `arc/reviewer/PROMPT.md`,
`arc/reviewer/versions/v*.md`, `arc/reviewer/CHANGELOG.md`, `evals/ringostar/sessions.json`,
`evals/ringostar/reviews.json`. Everything else is private.

### The content model
The generator writes these files, each with a written schema the check validates (code standard 8):

| File | Holds | From |
|---|---|---|
| `meta.json` | when and from which commit it was generated, the allowlist entries used, the redactions applied | git, the allowlist |
| `versions.json` | per product (`arc`, `reviewer`): each version's number, date, title, changelog text, proposal ids, full text, and the line diff from the version before | `versions/`, `CHANGELOG.md` |
| `proposals.json` | per proposal: id, date, title, status, what it applies to, and the observation, change, expected effect, measured by and result as markdown; links to private files turned into plain text | `arc/proposals/` |
| `architecture.json` (W3) | nodes, links and rituals for each ARC version (see below) | `site/model/architecture.json`, checked against the version's text |
| `evidence.json` | RingoStar per conversation (dates, agent, minutes, prompts, tool calls, compactions, cost, before or after ARC) and the reviewer scores by version and model, with the totals the site shows | `evals/ringostar/*.json` |

The current version is the newest of `versions.json`. Diffs are line diffs computed by the
generator, so no dependency is needed. `meta.json` holds no date, so regenerating unchanged files
gives the same bytes; the check regenerates in memory and fails on any difference, on a schema
mismatch (`site/content/*.schema.json`) and on a leak.

The site's code (`site/app`, `site/components`, `site/lib/content.ts`) imports only these JSON
files; a test (`scripts/test/site-boundary.test.mjs`) fails if any site source imports a path
outside `site/` or the file system. All pages are static. The 3D object on `/`
(`components/LayersScene.tsx`) loads only in the browser, and only on that page.

### The architecture view (built in W3)
ARC's text is prose, so the shape of the architecture is written by hand once per ARC version in
`site/model/architecture.json`; the generator checks it and writes `content/architecture.json`. Each node names the section of ARC it comes from, and a test
fails if that section heading does not exist in that version's text; the panel text is quoted
from the section, never written fresh.
- **Layers:** the six layers (0 Foundation to 5 Rituals) as planes.
- **Nodes on a layer:** files and folders (`CLAUDE.md`, `PROCESS.md`, `STATUS.md`, `NOTES.md`,
  `INBOX.md`, `log/`, `decisions/`, `ROSTER.md`, charters, the check command, ...).
- **Actors:** the founder, a general session, the manager, a role agent, HR, the reviewer.
- **Links, typed:** reads at start, writes at end, hands off to, hires, assigns, approves,
  checks, reviews.
- **Rituals:** an ordered list of links (start of session, end of session, a handoff, the manager
  delegating, hiring, a change to ARC itself), played as movement along the links with one
  caption per step.
- **A visitor can:** turn and zoom; pull the layers apart; click a node for its quoted text and
  its section; play a ritual; read the same content as a plain list.

### The history view (built in W4)
Two lanes on one timeline, ARC and the reviewer, because most change so far is the reviewer's
(three versions, five proposals) while ARC is still at v0.1. Each version is a stop; between two
stops are the proposals that made the second. A visitor walks it in order: a version's changelog
line, then each proposal (observation, change, expected effect, result), then the diff, then the
full text. A note before v0.1 says it was revised once in place, without a record. The numbers a
proposal cites link to the evidence page.

### Pages
Built in W2: `/` (what ARC is, from the newest version's opening, and the layers as glass plates
that come apart on scroll), `/history` (a plain list for now), `/arc/[version]` and
`/reviewer/[version]` (changelog entry, proposals, diff, full text), `/proposals/[id]`.
Built in W3: `/architecture` (the scene, its panel, the six rituals, and the same content as a
list). Built in W4: `/history` (an overview in two lanes and the walk, stop by stop).
Planned: `/evidence` (W5).
`site/test/` checks the built pages against the content after `next build`.
