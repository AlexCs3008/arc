# D-012 · 2026-11-16 · The publishing allowlist: ARC's own texts and RingoStar's numbers
- **Status:** approved by the founder 2026-11-16, with the answers below. Nothing is public until deployed on the founder's word (W6).
- **Why:** D-003 says the site is built only from paths an allowlist names. W1 has to say which paths, and how the allowlist is kept the only gate.
- **Decision:** the site may read these repo paths, and nothing else:

  | Path | What a visitor gets | Notes |
  |---|---|---|
  | `arc/versions/v*.md` | every published text of ARC | the current text is the newest of these, so `arc/ARC.md` is not needed |
  | `arc/CHANGELOG.md` | why each version exists | |
  | `arc/proposals/P-*.md` | each change: observation, change, expected effect, result | RingoStar appears as numbers, session ids, agent names and one-line descriptions of what a session did (e.g. "a general session rewrote an owned area") |
  | `arc/reviewer/PROMPT.md`, `arc/reviewer/versions/v*.md`, `arc/reviewer/CHANGELOG.md` | the session reviewer, which is part of ARC (D-009), and its history | its history is where most of the change so far is (three versions, five proposals) |
  | `evals/ringostar/sessions.json`, `evals/ringostar/reviews.json` | RingoStar's numbers: 35 conversations, 64 log entries, 69 reviewer scores | numbers, 8-character ids and agent names only (D-003) |

  Not public: `research/` (cited prose about RingoStar sessions, more than numbers), `docs/` (how this project is run: logs, decisions, reviews with the founder's notes, the brief), `evals/local/`, `scripts/`, `.claude/`. Links from public files to these become plain text, for example "a private study".

  How it is kept the only gate:
  1. The list lives in `site/allowlist.json`; each entry names the decision that added it (this file for the first ones). Adding a path is a new decision file (D-003).
  2. The generator (D-014) opens only files matched by the list; a test feeds it a repo with files outside the list and shows none of their text reaches the output.
  3. A leak check over the generated content fails the build on: a home path (`/Users/<name>`, `/home/<name>`), an e-mail address, a name on the allowlist's deny list (private folder names), or any line of 60 characters or more from `evals/local/`. Generic paths such as `~/.claude/agents/` are allowed; they name Claude Code's folders, not the founder's.
  4. Redactions: published versions are never edited, so text that must not be public is replaced at generation time by an exact-string rule in the allowlist, applied to every file its pattern matches (so a later version that keeps the text is covered too), shown on the site as "[removed: <reason>]". A rule that matches no file fails the build. The rule of thumb: names may be shown; paths into private folders or repos are removed, since a visitor cannot open them and they only show how private places are laid out. The first rules, all in v0.1: the path of a private guide in another of the founder's folders (layer 0, recipes), and the two RingoStar file paths given as references (`app/scripts/test.sh` in the Swift recipe, `.claude/agents/manager.md` under "First hire"); the words "Reference setup: Ringo_star" and similar stay.
- **Consequences:** future proposals and versions become public when the site is next built, so they are written knowing that. Proposals cite research files that stay private. More RingoStar content, or `research/`, or the numbers of this repo's own reviews (`evals/arc/reviews.json`, E3.3) can be added later, each by its own decision.
- **Founder's answers (2026-11-16):** (a) proposals are public in full, with their descriptions of RingoStar sessions. (b) The name RingoStar and its agent names (manager, hr, release, engagement, content, frontend, audio) may be shown. (c) Left to best practice: the rule of thumb in point 4. "REA" stays, as a name without a path.
- **Supersedes / Superseded by:** fills in D-003.
