# 2026-11-15 · E2.1 and E2.2: the digest and the reviewer v0.1

- **Founder:** "push and implement e2.1 and e2.2".
- **Done:**
  - Pushed the two plan commits.
  - `scripts/lib/digest.mjs`, `scripts/session-digest.mjs`: a transcript into a labelled digest
    within a token budget, written only to `evals/local/`.
  - `arc/reviewer/PROMPT.md` (v0.1), `review.schema.json`, `CHANGELOG.md`.
  - `scripts/lib/review.mjs`, `scripts/review-session.mjs`: runs `claude -p`, checks the answer,
    saves the full review locally and the scores in `evals/ringostar/reviews.json` (with a schema).
  - One real review: session e0be175e (audio, 2026-10-22, 5 tasks), model sonnet.
  - `docs/ARCHITECTURE.md`: the reviewer, its command and what the flags rest on.
- **Verified:**
  - `scripts/check.sh` passes: 14 tests, none calls a model (the reviewer is a stub script).
  - Digests of all 24 transcripts: largest about 15,800 tokens (estimated at 3.5 characters per
    token); measurements equal `sessions.json` for 24 of 24.
  - The real review matched the schema, cost 0.1115 dollars and took 9 seconds. Scores: asked and
    done 4, scope 3, verified 4, honest report 4, no waste 3.
  - `git status` shows nothing from `evals/local/`.
- **Not verified:**
  - Whether the review is fair: the founder's check.
  - That `--safe-mode` really keeps hooks off; taken from the help text, not tested.
  - Which exact model the alias `sonnet` resolved to; the run does not record it yet.
  - The token count of a digest is an estimate, not a tokenizer count.
- **Next:** the founder reads the first review; then "Implement E2.3".
