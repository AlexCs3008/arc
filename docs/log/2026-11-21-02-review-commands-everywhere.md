# 2026-11-21 · The review commands work in every project

- **Founder:** "review commands not available on my manager session, in ringo star. why?", then
  "Make the commands available in every project, Change the script to save ringo star records
  under ARC's".
- **Why they were missing:** both skills were project skills of ARC only, and their steps called
  `node scripts/...` by a path that exists only here. The status item "Try `/review-run` in a
  manager session" could not be done; the session that wrote it did not check where the skill
  would load.
- **Done:**
  - `~/.claude/skills/review` and `review-run` are links to `.claude/skills/` here; the skills
    call ARC's scripts by full path and say where the record went.
  - `reviewsDirFor` and `projectSet` in `scripts/lib/record.mjs`: ARC's records stay in
    `docs/reviews/`; another project's go to `evals/local/<project>/records/` (not committed).
    `review-here.mjs`, `review-run.mjs` and `mark-review.mjs` use them; a test covers both cases.
  - D-019; architecture, status and `CLAUDE.md` updated.
- **Verified:**
  - Skill locations, links, name clashes and pick-up during a session checked against
    code.claude.com/docs/en/skills (2026-11-21).
  - From RingoStar's folder, `review-run.mjs` listed the five runs of manager session 7d4b47d0;
    RingoStar's `git status` was the same before and after.
  - `scripts/check.sh` passes.
- **Not verified:** a full review from RingoStar (it costs a reviewer run); `/review-run` typed
  in a RingoStar session.
- **Judgment calls:**
  - The project's set name drops non-letters (`ringo_star` is `ringostar`), so new digests land
    next to the study's existing ones instead of in a second folder.
  - Records go to a new `records/` folder, apart from the study's `reviews/`, whose files
    `review-summary.mjs` reads.
- **Next:** the founder types `/review-run` in a RingoStar manager session.
