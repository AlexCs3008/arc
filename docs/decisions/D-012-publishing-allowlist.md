# D-012 · 2026-11-16 · The publishing allowlist: ARC's own texts and RingoStar's numbers
- **Status:** proposed in W1; waiting for the founder's check. Nothing is public until approved and deployed on the founder's word.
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
  3. A leak check over the generated content fails the build on: a home path (`/Users/`, `~/`), an e-mail address, a path into another project, or any text from `evals/local/`.
  4. Redactions: published versions are never edited, so a line that must not be public is replaced at generation time by an exact-string rule in the allowlist, shown on the site as "[removed: <reason>]". A rule that no longer matches fails the build. The first rule: in v0.1, layer 0, recipes, the path of a private guide in another of the founder's folders ("Full walkthrough for Python + Node: ...").
- **Consequences:** future proposals and versions become public when the site is next built, so they are written knowing that. Proposals cite research files that stay private. More RingoStar content, or `research/`, or the numbers of this repo's own reviews (`evals/arc/reviews.json`, E3.3) can be added later, each by its own decision.
- **Open for the founder:** three things worth a direct yes or no. (a) Proposals with their one-line descriptions of RingoStar sessions, or proposals cut to their change and result only. (b) The name "RingoStar" and its agent names (manager, hr, release, engagement, content, frontend, audio) shown on the site. (c) v0.1 mentions "REA" and RingoStar file paths (`app/scripts/test.sh`, `.claude/agents/manager.md`) as references; kept as they are, or redacted like the guide path.
- **Supersedes / Superseded by:** fills in D-003.
