# Architecture

No code yet apart from the check command. This is how the parts are meant to connect.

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
  content becomes public (D-003). The allowlist is defined in phase W1.
- Other projects are read, never written. What is stored from them is numbers and agent names.
- The session reviewer runs as a separate non-interactive run and must not trigger its own hook.

## The check command

`scripts/check.sh`: snapshot size limits (`CLAUDE.md` and `STATUS.md` under 80 lines, each
`NOTES.md` under 60), published versions unchanged and recorded, `arc/ARC.md` equal to the newest
version, no emojis in any tracked or new file.
