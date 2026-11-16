# 2026-11-16 · Propose reviewer v0.3 for manager sessions

- **Founder:** marked the review of the E3.1 session: 5, fair, with a note ("no waste" is a 4;
  the session used the strongest model at medium effort, so others may average lower). On
  manager sessions: wants the run blocks and the delegation score; a review of each run only
  when the founder asks for it by command, and the same for the manager.
- **Done:**
  - The marks recorded in `docs/reviews/2026-11-15-01-general.json` with `mark-review.mjs`.
  - Three proposals, status `proposed`: P-003 (each agent run a block in the digest of the
    session that started it), P-004 (a sixth score, delegation), P-005 (`/review-run`).
  - The roadmap and the status file point at them.
- **Verified:** `scripts/check.sh` passes. The numbers in the proposals were read from
  `evals/ringostar/sessions.json`, `reviews.json` and the two manager transcripts with their
  run files (sizes and counts only; no RingoStar text is in the repo).
- **Not verified:**
  - Nothing is built or measured; the pass marks in the proposals are untested.
  - Whether a command can be typed inside a run's own view (P-005 names this).
  - Typing `/review` as a person is still untried; this session's marks went through the script.
- **Judgment calls:**
  - No separate command for manager sessions: `/review` shows the run blocks and the
    delegation score by itself when the session started runs. The founder allowed a second
    command; one fewer to remember seemed better.
  - One prompt and one record shape for all sessions; delegation reads "no agent runs" elsewhere.
- **Next:** the founder approves or rejects each proposal; then "publish reviewer v0.3".
