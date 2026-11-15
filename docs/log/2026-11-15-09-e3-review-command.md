# 2026-11-15 · E3.1: the `/review` command

- **Founder:** "Implement and push"; asked how manager sessions get reviewed, since they are
  the most important: the work is directed there and the agents are started from there.
- **Done:**
  - Pushed the E3 plan.
  - `scripts/lib/record.mjs`, `scripts/review-here.mjs`, `scripts/mark-review.mjs`,
    `.claude/skills/review/SKILL.md`, `arc/reviewer/record.schema.json`; the check validates
    `docs/reviews/`; the end ritual in `docs/PROCESS.md` has the step.
  - Fault found by the first real run and fixed: resubmitted founder prompts were counted twice.
    `activeBranch` in `scripts/lib/transcript.mjs`; `evals/ringostar/sessions.json` regenerated
    (5 of 35 rows changed, founder prompts only); the E1 study corrected.
  - Founder note on manager sessions in the roadmap, as input for reviewer v0.3.
  - This session reviewed with the command's script: `docs/reviews/2026-11-15-01-general.json`.
- **Verified:** `scripts/check.sh` passes (24 tests, none calls a model). A first version of the
  branch fix dropped parallel tool calls; the comparison of the data before and after showed it
  (tool calls fell in 9 rows) and it was replaced. With the final version only founder prompts
  change. A record with a planted wrong value failed the check, then was restored. The record's
  measurements equal a fresh computation from the same transcript.
- **Not verified:**
  - Typing `/review` as a person: the skill file has not been used yet.
  - The skill documentation: not read; the format follows an installed skill.
  - The review of this session was started by the agent before its final report, so the report
    is not part of what was reviewed.
- **Next:** the founder marks this session's review; "Propose reviewer v0.3 for manager
  sessions"; "Implement E3.2".
