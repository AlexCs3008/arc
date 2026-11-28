# 2026-11-21 · RingoStar reads the current ARC

- **Founder:** "make sure he is using the most updated ARC", then "Apply the fix".
- **Done:**
  - `REA projects/ARC.md` replaced with a link to `arc/ARC.md` in this repo. RingoStar's
    `CLAUDE.md` names `../ARC.md`, so it now reads the current text with no change inside
    RingoStar.
  - `~/.claude/agents/hr.md` names `/Users/alejandroalonso/projects/ARC/arc/ARC.md`.
  - `CLAUDE.md`, status, roadmap (A1) and process updated; the waiting item is closed.
- **Verified:**
  - Before the change, the old file, `arc/ARC.md` and `arc/versions/v0.1.md` were byte-identical.
    After it, `../ARC.md` from RingoStar resolves and reads the same bytes as v0.1.
  - `scripts/check.sh` passes.
- **Not verified:**
  - No RingoStar or HR session has run since the change.
- **Judgment calls:**
  - The link points at `arc/ARC.md`, not at a frozen version, so a new version reaches RingoStar
    once it is applied. `arc/ARC.md` changes only through an approved proposal (D-002).
  - A copy of the old file was kept in this session's scratchpad only; it equals v0.1.
- **Next:** the founder chooses between marking the ten reviewed sessions (E2.3) and reviewing
  today's RingoStar work afterwards. `/review` lives in this repo's `.claude/skills/`, so it is
  not available inside a RingoStar session.
