# 2026-11-15 · E1: study of RingoStar's history

- **Founder:** "Push and implement E1".
- **Done:**
  - Pushed the setup commit to the private repo.
  - `scripts/lib/transcript.mjs` (a transcript or a log entry into numbers), `scripts/ringostar-study.mjs`,
    `scripts/lib/validate.mjs`, `scripts/validate-evals.mjs`, tests in `scripts/test/`.
  - `evals/ringostar/sessions.json` (35 session rows, 64 log entries) and its schema.
  - `research/2026-11-15-ringostar-retrospective.md`: 7 findings, 6 measurements kept, 5 dropped,
    4 candidate proposals.
  - The check command now runs the script tests and validates `evals/`; CI installs Node.
  - D-008 and code standard 5: data scripts are Node.
- **Verified:** `scripts/check.sh` passes (7 tests). A planted wrong type in `sessions.json` failed
  the check, then the file was regenerated. `git status --porcelain` in RingoStar was identical
  before and after the study (0 changed files). A test checks that no prompt text reaches the output.
- **Not verified:**
  - Which measurements separate good sessions from bad: needs the founder's rating of five
    sessions (STATUS).
  - The 30-day transcript retention is inferred from the oldest file, not read in the docs.
  - CI on GitHub for this commit (not pushed).
  - Totals in the study were computed in one-off commands, not by a committed script.
- **Next:** the founder rates the five sessions; then "Plan E2".
