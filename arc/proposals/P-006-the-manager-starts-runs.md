# P-006 · 2026-11-29 · The manager may start role agents as runs, and ARC says what a run is
- **Status:** applied in v0.2 (approved by the founder 2026-11-29)
- **Set:** first of five on how the manager runs agents (P-006 to P-010). The other four add one
  paragraph each to the section this one creates; each can be approved alone.
- **Observation:** observation 12 (E1, 2026-11-15): the manager starts role agents itself, and
  ARC does not describe it. ARC's manager "works only in Discuss, Research and Plan modes" and
  "assigns agreed tasks by appending to the owner's INBOX". The new reviews confirm it strongly
  (`research/2026-11-28-new-reviews.md`, sections 1 and 6):
  - 3 of 3 RingoStar sessions that directed work from 2026-11-21 to 2026-11-26 started runs, 13
    in all: frontend 6, audio 5, release 1, engagement 1 (e5bdba2b 6, 8933dc95 2, a547898f 5).
    With the 11 runs of 2026-11-12 (6f28dcef, 7d4b47d0), 24 runs in 5 sessions.
  - All 13 were started the same way: the Agent tool with a role agent's name, set to run in the
    background. Their tasks were 1,736 to 3,834 characters. (Counted 2026-11-29 from the
    transcripts.)
  - 4 runs were stopped by the usage limit before they reported. All 4 were resumed with a
    message to the run, and all 4 then finished and reported (digests of e5bdba2b, a547898f).
  - In e5bdba2b the 5th run's unfinished work sat in the main checkout, and the 6th run had to be
    told to work around it in its own worktree (the digest's follow-up messages).
  - The reviewer has scored delegation since v0.3 (P-004), so ARC's text is the only part of the
    system that does not know runs exist.
- **Change:** two edits in layer 4.
  1. "First hire: the manager". Old:
     ```
     ### First hire: the manager
     A manager keeps the whole project in view and talks with the founder about direction. It owns
     `ROADMAP.md`, `PRODUCT_AREAS.md`, `SPEC.md` and direction decisions; it works only in Discuss,
     Research and Plan modes; and it assigns agreed tasks by appending to the owner's INBOX (unowned
     tasks go into the roadmap and its NOTES as "Unassigned"). It suggests new hires when an unowned
     area keeps collecting work. Reference charter: Ringo_star `.claude/agents/manager.md`.
     ```
     New:
     ```
     ### First hire: the manager
     A manager keeps the whole project in view and talks with the founder about direction. It owns
     `ROADMAP.md`, `PRODUCT_AREAS.md`, `SPEC.md` and direction decisions; it works only in Discuss,
     Research and Plan modes and never builds. It hands an agreed task to its owner in one of two
     ways: an item appended to the owner's INBOX, picked up when that agent next starts, or a run,
     when the founder says so ("start the agents", "send S3 to audio"; see Running agents).
     Unowned tasks go into the roadmap and its NOTES as "Unassigned". It suggests new hires when an
     unowned area keeps collecting work. Reference charter: Ringo_star `.claude/agents/manager.md`.
     ```
  2. A new section before "Charter recipe". Old:
     ```
     ### Charter recipe
     ```
     New:
     ```
     ### Running agents
     A run is a role agent started from the manager's session for one agreed task (a roadmap step,
     or a fix the founder asked for): the Agent tool with the agent's name. It runs in the
     background, so the founder keeps talking with the manager. It does not see the manager's
     conversation; it knows what its charter, its reading and the task tell it. It works in its own
     git worktree and branch, merged one at a time (layer 5, Parallel work), stops where the task
     says, and hands a report back to the manager. The founder can open a run and type into it. A
     run that stops before its report (a usage limit, an error) is resumed with a message to it
     that says where it stopped; it is not started again.

     ### Charter recipe
     ```
- **Expected effect:** a manager hired or reviewed under the new version is told how to do what
  RingoStar's manager already does, including the two things it had to work out alone: a worktree
  for every run, and resuming a stopped run instead of starting it again.
- **Measured by:** (a) when HR next reviews RingoStar's manager against the new version, its
  charter describes runs as this section does (yes or no). (b) In the next 5 sessions that start
  runs: every run's task names one roster owner (13 of 13 now), every run stopped before its
  report is resumed rather than started again (4 of 4 now), and no run's unfinished work sits in
  the main checkout (1 case in 13 runs now). Read from the digests.
- **Checked against the documentation (2026-11-29):** code.claude.com/docs/en/sub-agents.
  "Each subagent runs in its own context window with a custom system prompt, specific tool
  access, and independent permissions." Frontmatter reference, `background`: "By default, custom
  subagents Claude spawns from the main conversation already start in the background". That the
  founder can open a run and type into it was checked for P-005 on the same page. How a stopped
  run is resumed was read only in a summary of the page, so the text rests on what the 4 resumed
  runs did, not on the page.
- **Reaches RingoStar through:** its manager charter, which does not mention runs or models
  (checked 2026-11-29). HR changes charters; asking HR to review the manager is the founder's step.
- **Not proposed here:** whether a session without the manager setting may start runs
  (observation 22, waiting on the founder's answer). Background sessions (`claude --bg`), which
  RingoStar has not used for runs.
- **Result (2026-12-08, from the digests, the transcripts and RingoStar's git history, read only;
  working in `research/2026-12-08-measuring-arc-v02.md`):** both marks met, on a thin base.
  The set: RingoStar's manager charter and roster carried v0.2 from 2026-11-29 12:35 (HR's review
  commit). The five reviewed sessions that started runs after that are f2e75a80, 4c2b2c3a,
  b7596d2b, 2536ec87 and bcf613d3: 32 runs. 0fda4739 is out: its one run started at 11:32 the same
  day, an hour before the charter.
  (a) Met: HR reviewed the manager against v0.2 on 2026-11-29. The charter now describes a run
  as this section does (background, own worktree and branch, no view of the conversation, a
  stopped run resumed and not started again) and adds the rules of P-007 to P-010. It does not say
  that the founder can open a run and type into it.
  (b) Met: every run's task names one roster owner, 32 of 32 (13 of 13 before); the one run
  stopped before its report (a usage limit, f2e75a80) was resumed with a message, 1 of 1 (4 of 4
  before), and no run was started again; no run edited in the main checkout, 0 of 32 (1 in 13
  before; counted from the edit calls of the 32 run transcripts, shell writes not counted).
  Limits: these are the five reviewed sessions, not the next five by time. Six other sessions
  started runs after the charter (3de6c3fd, b74254c9, 7afb1488, 4785a7f5, a69bac51, fe801d4c); all
  six come before the last two of the five in time and three before the first; none is reviewed,
  and the founder chooses what is reviewed. The resume rule was tested once.
