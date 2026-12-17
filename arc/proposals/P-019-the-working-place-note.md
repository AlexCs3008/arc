# P-019 · 2026-12-08 · Every run reads one short note about the place it works in
- **Status:** applied in v0.3 (approved by the founder 2026-12-08)
- **Set:** second of three for ARC v0.3 (P-018 to P-020); each can be approved alone.
- **Observation:** observation 25 (`research/2026-12-08-new-reviews.md`), and P-007's Result:
  what runs lack now is not about their step but about where they work.
  - 12 of the 15 runs reviewed after ARC v0.2 name blocked commands: 9 blocked by worktree
    isolation, 6 by blocked waits (sleep, Monitor), 3 both. Before, 0 of 8. The tool error rate
    is above 0 in 15 of 15 (median 0.042), against 1 of 8.
  - 7 of 15 one-change answers ask for a fact the run was not given: which paths it may use,
    that the commit hook already runs the check, how to wait for a long command. P-007 (a) is
    not met for this reason: 5 of its 8 answers still point at the task, and over all 14 runs 9
    do.
  - Two runs ran the full check by hand and then again through the hook (12-07-06-release,
    12-08-02-audio); one wrote a wait loop that never ended (12-07-03-frontend).
  - These facts are the same for every run of a project, so writing them into each task repeats
    them, and leaving them out costs each run the same retries.
- **Change:**
  1. Layer 4, "Agent memory", a new entry after `log/`:
     ```
     - `docs/team/RUNS.md` (one for the team, kept by the manager, under 25 lines): what every
       run needs to know about the place it works in, and nothing about any step. Where a run
       may work and what is blocked (its worktree; commands in the main checkout are refused);
       where shared data and scratch files are reached from a worktree; what the commit hook
       runs, so nothing is run twice; how to wait for a long command (start it in the
       background and go on when it reports; no sleep loops, no polling); tests known to fail
       under load. When a run's report names a blocked command or a fact it lacked, the manager
       adds the line.
     ```
  2. Layer 4, "Running agents", "The task", the third bullet. Old:
     ```
     - the files, docs and decisions to read first, by path;
     ```
     New:
     ```
     - the files, docs and decisions to read first, by path, starting with `docs/team/RUNS.md`;
     ```
- **Expected effect:** a run learns the rules of its working place once, at its start, instead
  of by being refused; the manager's tasks stay about the step.
- **Measured by:** in the next 10 reviewed runs started after the note exists: (a) runs whose
  review names a blocked command: at most 4 (12 of 15 now); (b) median tool error rate under
  0.02 (0.042 now); (c) one-change answers that ask for a fact about the working place: at most
  1 (7 of 15 now); (d) runs that run the full check by hand and again through the hook: 0 (2
  now). This replaces P-007 (a), whose mark counted every answer that pointed at the task,
  whatever it lacked; P-007 (b) stays.
- **Scope:** every project that starts runs. What is refused comes from Claude Code's own
  guards, not from one project; the evidence so far is one project. A project that starts no
  runs writes no note.
- **Reaches a project through:** the manager, who writes the note and names it in its tasks;
  HR's next review adds the sentence to the manager's charter.
- **Checked against the documentation (2026-12-08, code.claude.com/docs/en: worktrees,
  sub-agents, tools-reference, and the changelog for 2.1.330 to 2.1.339, by a Sonnet agent):**
  - A run with worktree isolation is refused edits in the main checkout, commands whose working
    folder is the main checkout, and git commands redirected there; one check on a command's
    shape cannot be turned off. Paths outside both follow the normal permission settings.
  - Long foreground sleeps are blocked. The documented ways to wait are a background command
    (the agent is told when it ends) and the Monitor tool; both are available to runs.
  - No changelog entry in that range adds a new guard; 2.1.337 fixes one false refusal. So the
    rise in blocked commands is not explained by one change [U]. A note cannot lift a guard; it
    can say the way that works.
- **Not proposed here:** permission or sandbox settings for a project (its own choice); adding
  the note to every charter's "Reads at start" (the task already names it, and charters are
  HR's).
- **Exposure so far (2026-12-17, by script, D-022):** followed in 15 of 15 Agent calls, in 4 of
  4 sessions that started runs since 2026-12-09 (17333711, 27da6b6d, 4c7ed7ba, 575e7785);
  before that date, 0 of 91 Agent calls in 20 sessions. Observed as: the task names `docs/team/RUNS.md`; helper agents that
  fetch pages are left out. Rule file `arc/exposure/P-019.json`; command
  `node scripts/exposure.mjs --rules arc/exposure/P-019.json --folder <RingoStar's transcripts> --after 2026-12-09`.
  This is not the Result: it says the rule is being followed, not that it helps. The marks
  above are read when their sessions and reviewed runs exist.
