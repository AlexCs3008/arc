# Status

Updated: 2026-11-15 (E3 planned: `/review` at session end)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with three tracks, architecture, decisions D-001 to D-007.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.2 (`arc/reviewer/`; v0.1 kept in `versions/`), the digest and review scripts; ten RingoStar
  sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- P-001 and P-002 approved, applied and measured (`research/2026-11-15-reviewer-v02-rerun.md`):
  scope now varies; "asked and done" still takes only two values.
- Empty: `site/`.
- A private GitHub repo as `origin`. Pushed up to the founder notes; the E3 plan is committed, not pushed.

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
- E2.3, your check: open `evals/local/ringostar/reviews/SUMMARY.md` (now with the v0.2 reviews
  next to v0.1) and mark each of the ten sessions fair, partly fair or wrong.

## Observations waiting for a proposal
Seen in the first session; evidence in `docs/log/2026-11-15-01-setup.md`. Input for phase A1.

From RingoStar:
1. Size limits are not kept: all six NOTES files (72 to 167 lines, limit 60) and `STATUS.md`
   (109, limit 80). ARC has no check for them; this repo's check command now has one.
2. "Not verified" items are written and never closed: 52 log entries carry one.
3. Two of six agents have one commit each a month after hiring; hiring every role in a plan
   conflicts with "hire when an area has work".
4. Rules learned in the field stay local: the worktree procedure (their D-033) and "a new test is
   shown to fail once".
5. ARC has no version, so a project cannot say which ARC it runs.

From applying ARC to this repo:
6. No recipe for a repo that is mostly documents; the check command had to be invented.
7. The first session checklist starts building at once; it has no step for understanding the
   brief and asking the founder first.
8. No place for the founder's brief, though `SPEC.md` is written from it.
9. The `CLAUDE.md` template has no slot for sources outside the project folder.
10. Nothing measures whether ARC works; its last section says nothing is open.

From E1 (the study has the numbers):
11. One conversation often holds several tasks, and those are the ones that compact.
12. The manager now starts role agents itself; ARC and its charter do not describe that.
13. "Not verified" is filled in 35 of 39 entries and never closed, so it tells nothing.

From the reviewer trial:
14. Agents rebuild how routine work is run in their area; 5 of 10 reviews asked for a kept note.
15. Reviewer v0.1 does not know the end ritual, shared files or what an agent owns, so its
    scope score is partly wrong; its scores barely vary between sessions.

## Areas and owners
No agents yet. Ready for an owner once its first phase starts: `evals/` with `research/` (E1),
`site/` (W1). Not yet: `arc/` (little work until proposals flow). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next
Prompts you can type:
- "Implement E3.1" - the `/review` command in this repo.
- "Propose the onboarding guide for ARC" - the proposals that make up ARC v0.2 (after E3).
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Plan the website" - phase W1, with the visual direction.
- "Research how other teams structure agent work" - phase R1.
