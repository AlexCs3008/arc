# Architecture

Code so far: the check command, the RingoStar study, the session reviewer and the first version of
the website (live since 2026-11-17; `site/README.md`).

## Words used in more than one sense

Found by a trial on 2026-12-17 (`research/2026-12-17-horsemen-trials.md`, trial 8).
- **Pass mark:** the number a proposal's "Measured by" must reach, fixed before the look.
- **Review, score, rating, fairness mark:** a review is what `/review` makes of a session. A
  score is the reviewer's number, 1 to 5. The founder gives a rating, 1 to 5, and a fairness
  mark: fair, partly fair or wrong. A bare "mark" is avoided.
- **Review record:** the file in `docs/reviews/` for one review. A line of a `reviews.json` is
  a row.
- **Snapshot:** in ARC, a memory file that is rewritten, not appended (`STATUS.md`). In
  `research/`, a copy of an outside source; "source copy" is the clearer name.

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
id, leaves the review step itself out, runs the reviewer and saves a record (shape:
`arc/reviewer/record.schema.json`): for ARC's own sessions in `docs/reviews/`, for any other
project in `evals/local/<project>/records/` here (D-019); `scripts/mark-review.mjs` adds the
founder's rating, fairness mark and note (D-010). Transcripts are read through `loadTranscript`,
which drops attempts the founder resubmitted.

Reviewer v0.4 (P-013 to P-017). The digest keeps the final report whole up to 12,000 characters
and shortens everything else first. `summarizeTranscript` also returns the model, the Claude Code
version and the minutes spent in commands longer than a minute. A record carries `ranOn`, and
the record of a session that started runs carries `runs`, one line of numbers per run
(`runList`). `--model <name>` on either command chooses the reviewing model; on something that
already has a record, the new review is saved in `evals/local/<project>/reviews/` and the record
is left alone. An outfitter session's `OWNS` comes from `OUTFITTER_OWNS`, which a test keeps in
step with `arc/outfitter/outfitter.md`.

Reviewer v0.5 (P-021 to P-026). Five rubric changes in `PROMPT.md` and one in the numbers:
`coveredMinutes` merges overlapping long commands, calls that start a run are counted apart, and
`spanMinutes` is the session's length from first line to last. Each version is measured on the
same 40 planted copies (`scripts/planted-flaws.mjs`, reviews saved per version).

Agent runs (reviewer v0.3). Claude Code saves each agent a session starts under that session:
`<session id>/subagents/agent-<id>.jsonl` with a `.meta.json` naming the agent and the tool
call that started it (code.claude.com/docs/en/sub-agents, read 2026-11-16).
`scripts/lib/runs.mjs` reads them, with the minutes planned in the task's `Budget:` line
(P-020); `scripts/run-status.mjs` prints what each run of a session is doing, with no model use; with
`--wait` it ends when a run passes 1.5 times its budget, to wake a manager that started it in
the background. In the digest of the session that started them, each run is
an `[R]` block: its numbers, the task, later messages, and the report it handed back. A run is
reviewed by itself only when the founder asks: `/review-run` (`.claude/skills/review-run/`,
`scripts/review-run.mjs`) builds the digest of the run's own transcript, where the manager's
words are `[M]` lines, and saves a record with `parent` and `run`. The same documentation says
skills typed with a run's transcript open go to that run's agent, so `/review` typed there
reviews the run (written into the skill, not yet tried).

Both commands work in every project: `~/.claude/skills/review` and `review-run` are links to
`.claude/skills/` here, and the skills call this repo's scripts by full path (D-019).

For the trial on past sessions, the full review, with its answers in words, is saved in `evals/local/<set>/reviews/`. Only the
scores, the reviewer version, the model and the cost go to `evals/<set>/reviews.json`;
`scripts/publish-review-scores.mjs` adds the same numbers from the founder's review records.
`evals/local/` is ignored by git; the scripts refuse to write digests or full reviews anywhere else.

## The outfitter (T1, D-020)

A user-level agent that equips an onboarded role agent with vetted tools. Its text is
`arc/outfitter/outfitter.md` (version on its title line, `CHANGELOG.md` beside it);
`~/.claude/agents/outfitter.md` links to it, so `claude --agent outfitter` runs the current text
in every project. In a project it writes only `docs/team/<name>/TOOLKIT.md`, the dated evidence in
`docs/team/<name>/toolkit/`, an INBOX item, its log entry, and, after the founder's yes, the
charter's "Reads at start" line and inline `mcpServers` entries. Nothing it writes comes here.

`scripts/outbound-queries.mjs` (`scripts/lib/outbound.mjs`) lists what a session sent outside
this machine (web searches, fetched addresses, MCP calls, shell commands with an address), from
its transcript and the runs it started, and flags any request that names a term from a local
list. It prints and writes nothing.

## Exposure (E5.1 and E5.2, D-022)

`node scripts/exposure.mjs --rules arc/exposure/P-009.json --ids <session ids> [--detail]`
(or `--reviewed <set>`, or `--folder <a project's transcripts>`, narrowed by `--after` and
`--before`) prints, for each rule in the file, in how many calls or sessions the rule was followed
(`scripts/lib/exposure.mjs`). It reads saved transcripts, writes nothing and uses no model; the
line holds counts and session ids only. A rule file (`arc/exposure/<proposal>.json`, schema
beside it, checked by `--check` in the check command) says how a rule is recognised, in one of
five kinds: `call-field` and `task-line` count a tool's launched calls; `read-before-edit`,
`file-written` and `command-run` count sessions. `applies` leaves out sessions the rule had
nothing to act on (`starts-runs`, `edits`); `standIn` says what a rule only approximates. Only
the session's own calls count, not those of agents it started.

## The check command

`scripts/check.sh`: snapshot size limits (`CLAUDE.md` and `STATUS.md` under 80 lines, each
`NOTES.md` under 60), published versions unchanged and recorded, `arc/ARC.md` equal to the newest
version, no emojis in any tracked or new file, the script tests pass, and every data file in `evals/` matches
the schema next to it; every exposure rule file matches its schema; every log entry dated from 2026-12-17 on has a "Not verified" line
(`scripts/check-log-entries.mjs`, D-024); on a machine that holds the source copies, every
quote in a research report stands where it is cited (`scripts/check-quotes.mjs`, D-023); the site's content is current, matches its schemas and leaks nothing; the
site's type check, lint, format check and build pass (`npm --prefix site run check`). The
pre-commit hook runs the site's checks only when files in `site/` are staged; CI always runs them.

## The website (built in W2 to W5, reworked in F1 to F5; live, D-018)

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
`evals/ringostar/reviews.json`, and by D-021 `evals/ringostar/team.json` and
`site/public/ringostar/*.png`. Everything else is private.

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
outside `site/` or the file system. All pages are static. Every number a page shows is computed
from the content files; a test fails on a digit typed into a page.

Text written for the site, not taken from the repo (D-015): the tour on `/`, the purpose of each
layer and the author (`site/lib/site.ts`), the three plain lines of each proposal
(`site/lib/story.ts`), and the short explanations on each page. It is public, and the original
text is always one click away.

### The look (F1, D-015, D-016)
A light, matte theme: off-white ground, dark text, and one colour per ARC layer (a plain value
for shapes, a darker "ink" for text), used wherever that layer appears: the figures, the 3D
plates, the layer headings in ARC's text and its contents list. Newsreader (a serif, served by
the site) for headings, Geist for text and labels.

### Windows (F1)
A long text opens over the page instead of sending the reader away. Each version of ARC and of
the reviewer, each proposal and each RingoStar conversation has its own page (`/arc/[version]`,
`/reviewer/[version]`, `/proposals/[id]`, `/sessions/[id]`), and a click inside the site opens
that page in a window through an intercepted route in the `@modal` slot
(`app/@modal/(.)…`). The window is a `<dialog>` (`components/Window.tsx`): it has the page's
address, scrolls inside, closes with its button, Escape or a click outside (one step back in
history), and returns focus to the link that opened it. A link from one window to another
replaces it. Versions show a contents list, and the note on where the text comes from below it.

### The home page as a tour (F2)
Eight screens (seven until W8, 2026-12-17), each one idea, a few sentences and one drawn SVG
figure built from the content files (`components/Figures.tsx`): the question and the state of
the study, the problem, the six layers, the start-of-session ritual, what ARC is and is not
(W8: its words in `lib/site.ts`, `WHAT_ARC_IS`; the figure `HarnessFigure`), the reviewer, what
is known, what comes next.
`components/Tour.tsx` turns the screens into a sideways track (scroll snap, buttons, arrow keys,
swipe); without scripts or with reduced motion they are one plain page.

### The architecture view (W3, reworked in F3, D-017)
ARC's text is prose, so the shape of the architecture is written by hand once per ARC version in
`site/model/architecture.json`; the generator checks it and writes `content/architecture.json`.
Each node names the section of ARC it comes from, and a test fails if that section heading does
not exist in that version's text; the panel quotes the section.
- **Layers, nodes, actors, typed links and rituals** as before: six plates, the files and
  folders on them, the founder and the agents above, and six rituals as ordered links with one
  caption per step.
- **The scene** is plain three.js (`components/ArchitectureScene.tsx`): `THREE.Timer`, three's
  `OrbitControls`, and one HTML layer of labels moved by projecting each node every frame. It
  opens with the first ritual lit at step one; the active link is drawn thick with moving dots.
  The three.js code loads only on this page, in the browser.
- **In words below it:** the rituals as cards; every node with its quote and every link, folded.

### Changes (W4, reworked in F4)
`/changes` (the old `/history` redirects): a sentence on the state (so far every proposal changed
the reviewer; ARC was still v0.1 when the page was built, the sentence is computed), the timeline strip in two lanes, every version on a sideways
rail, and every proposal in three plain lines (noticed, changed, result) with the full record in
a window.

### Pages
`/` (the tour), `/architecture` ("How it works"), `/reviewer` (what the reviewer is, sees and
cannot see, its scores and answers quoted from its text, model, cost, limits), `/evidence` (what
the numbers show and cannot show, four totals, medians before and with ARC, the reviewer's means
with how often two runs agree, and a link per conversation), `/changes`, and the window pages
above. `site/test/` checks the built pages against the content after `next build`.
