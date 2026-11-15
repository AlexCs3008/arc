# Status

Updated: 2026-11-15 (E2 planned: the session reviewer, by hand)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with three tracks, architecture, decisions D-001 to D-007.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- Empty: `site/`, `arc/proposals/`.
- A private GitHub repo as `origin`. Setup and E1 are pushed; the E2 plan is committed, not pushed.

## How to run
- Check: `scripts/check.sh` (needs Node 24)
- Study: `node scripts/ringostar-study.mjs <ringo_star> <its transcripts folder> evals/ringostar/sessions.json`
- After a fresh clone: `lefthook install`

## Waiting on the founder
- Outside this repo, when you choose: replace `REA projects/ARC.md` with a link to
  `arc/ARC.md` here, and point `~/.claude/agents/hr.md` at the new path. Until then RingoStar and
  HR keep reading the old file, which equals v0.1.
- E1, your check: say how each of these RingoStar sessions went (good, mixed, bad), so the
  measurements can be tested against your judgment: audio 10-22 (5 tasks, 2 compactions),
  audio 10-23 (4 tasks, 2 compactions), frontend 10-23 (3 tasks), the manager session of 11-12
  that started 6 agent runs, and content 10-23 (1 task).
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree.
- E2 plan: "Decisions for your review (E2)" in the roadmap, and 10 sessions to rate (E2.1).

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

## Areas and owners
No agents yet. Ready for an owner once its first phase starts: `evals/` with `research/` (E1),
`site/` (W1). Not yet: `arc/` (little work until proposals flow). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next
Prompts you can type:
- "Implement E2.1" - keep the transcripts and collect your ratings (they expire; do this first).
- "Implement E2.1 to E2.3" - up to the first reviewed session.
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Plan the website" - phase W1, with the visual direction.
- "Research how other teams structure agent work" - phase R1.
