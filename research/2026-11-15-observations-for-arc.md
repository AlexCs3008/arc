# Observations waiting for a proposal

Kept here since 2026-11-15, when the list outgrew `docs/STATUS.md`. Each line is something seen,
not yet a proposal. When one becomes a proposal, add its number (P-xxx) to the line.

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
12. The manager now starts role agents itself; ARC and its charter do not describe that. (P-006)
13. "Not verified" is filled in 35 of 39 entries and never closed, so it tells nothing.

From the reviewer trial:
14. Agents rebuild how routine work is run in their area; 5 of 10 reviews asked for a kept note.
15. Reviewer v0.1 does not know the end ritual, shared files or what an agent owns, so its
    scope score is partly wrong; its scores barely vary between sessions. (P-001, P-002)

From building the review command:
16. A manager's session is where work is directed and agents are started, and the reviewer
    sees each agent run as one line.
17. A transcript keeps prompts the founder resubmitted; anything that counts prompts must drop them.

From the new reviews (2026-11-28; `research/2026-11-28-new-reviews.md`, record ids there):
18. Runs are stopped by the usage limit and ARC does not plan for it: 4 of 13 runs, in the 2 of
    3 sessions that started runs two at a time; every run used its session's model. The founder
    asks for the manager to manage tokens and models. (P-008, P-009)
19. The live app is checked only by the founder: 6 of 11 RingoStar records say the agent never
    ran it; once, a defect passed every check and reached the founder. (P-011)
20. A run's task can be clear and still incomplete: 4 of 8 run reviews name something the task
    or the order of runs should have given them, while delegation called every task clear.
    (P-007; checking a run's work before relaying it: P-010)
21. New files in shared code have no owner: 3 of 4 frontend run reviews lose the scope point over
    a file the roster does not list. ARC's rule covers new test files only. (P-012)
22. A general session ran the team: one of the three sessions that started runs had no agent
    set, so the manager's rules did not formally apply.

The same data confirms 12 (strongly), 14 (more weakly) and 17 (the fix misses one case).

From the study of run sizes (2026-11-29; `research/2026-11-29-sizing-agent-runs.md`):
23. Runs re-read their start-up on every turn: 43k to 225k tokens read before the first edit,
    and halving it would save 28% of re-read tokens where splitting a run in two saves none.
    About 29% of that reading is project docs, ARC's start reading among them, which was written
    for sessions the founder opens, not for runs that arrive with a task.
