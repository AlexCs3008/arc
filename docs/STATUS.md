# Status

Updated: 2026-11-16 (reviewer v0.3 published: P-003, P-004, P-005)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with three tracks, architecture, decisions D-001 to D-007.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.3 (`arc/reviewer/`; v0.1 and v0.2 kept in `versions/`), the digest and review scripts; ten RingoStar
  sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- `/review`: reviews the running session and records your marks in `docs/reviews/` (E3.1).
- `/review-run`: reviews one agent run the session started, only when you ask (P-005).
  A manager's review shows each run as a block and has a sixth score, delegation (P-003, P-004).
- P-001 and P-002 approved, applied and measured (`research/2026-11-15-reviewer-v02-rerun.md`):
  scope now varies; "asked and done" still takes only two values.
- Empty: `site/`.
- A private GitHub repo as `origin`. Everything is pushed.

## How to run
- Check: `scripts/check.sh` (needs Node 24)
- Study: `node scripts/ringostar-study.mjs <ringo_star> <its transcripts folder> evals/ringostar/sessions.json`
- Review a session: `node scripts/session-digest.mjs <transcript> ringostar`, then
  `node scripts/review-session.mjs <id> ringostar`
- After a fresh clone: `lefthook install`

## Waiting on the founder
- Outside this repo, when you choose: replace `REA projects/ARC.md` with a link to
  `arc/ARC.md` here, and point `~/.claude/agents/hr.md` at the new path. Until then RingoStar and
  HR keep reading the old file, which equals v0.1.
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree.
- Reviewer v0.3, your checks: in `evals/local/ringostar/reviews/SUMMARY.md`, read the
  delegation line of `6f28dcef` and `7d4b47d0` (fair?), and one run's review next to its
  manager's. Try `/review-run` in a manager session, and `/review` inside an open run.
- E3.1, your check: type `/review` at the end of a session here. The review of the session
  that built it is marked (5, fair, with your note).
- E2.3, your check: open `evals/local/ringostar/reviews/SUMMARY.md` (now with the v0.2 reviews
  next to v0.1) and mark each of the ten sessions fair, partly fair or wrong.

## Observations waiting for a proposal
17 so far, from RingoStar, from applying ARC here, from E1 and from the reviewer:
`research/2026-11-15-observations-for-arc.md`. Input for phase A1 and the onboarding guide.

## Areas and owners
No agents yet. Ready for an owner once its first phase starts: `evals/` with `research/` (E1),
`site/` (W1). Not yet: `arc/` (little work until proposals flow). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next
Prompts you can type:
- "Implement E3.2" - the fallback hook and the reminder.
- "Propose the onboarding guide for ARC" - the proposals that make up ARC v0.2 (after E3).
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Plan the website" - phase W1, with the visual direction.
- "Research how other teams structure agent work" - phase R1.
