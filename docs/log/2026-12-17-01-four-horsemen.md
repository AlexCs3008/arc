# 2026-12-17 · Research: the four horsemen of vibe coding (R3)

- **Founder:** study gstack, pstack, "astack" (Karpathy) and mattpocock/skills for what they can
  teach ARC: the main idea first, a quick pass, then a planned deep dive done "in an engineer
  smart way", with an agent per report and another model reviewing it. Both Karpathy items.
  Then "Implement R3.1", "Agreed, implement R3.2", "Implement R3.3".
- **Done:**
  - A first pass from READMEs: `research/2026-12-17-four-horsemen-first-pass.md`. There is no
    "astack": the fourth is Karpathy's LLM Wiki gist, and the starred "Karpathy" repository is
    another author's.
  - R3 planned in `docs/ROADMAP.md`: five topics; snapshot, research, a quote check by script, a
    blind review on another model, a resolve step.
  - `scripts/check-quotes.mjs` with 8 tests; `evals/horsemen/runs.json` with a schema.
  - R3.1, the pilot on the Karpathy topic, with a second review on a copy holding three planted
    errors: 3 of 3 found.
  - R3.2: four more reports. 16 agent runs in all, about 91 minutes, 49 findings, all accepted.
  - R3.3: `research/2026-12-17-horsemen-observations-for-arc.md`: 20 observations (4 candidates,
    7 trials, 7 not for ARC, 2 questions) and a section on the mechanism.
  - Three commits: 9690fd9, 306cacb and this one.
- **Judgment calls:**
  - gstack was split into two topics (its evals, the pack) without asking.
  - The planted errors were all made to pass the quote check, in place of the planned "quote
    from the wrong file".
  - The working folder moved from `evals/local/` to `research/local/` (new line in
    `.gitignore`), because the site's leak check reads `evals/local/` as private text.
  - The 500-line cap on reports was lifted to 540 to 560 for the resolve step, so that evidence
    was not cut to make room.
  - Agents ran on Sonnet and Opus, never Fable; the report on gstack's evals was written by
    Opus and reviewed by Sonnet, the others the other way round.
  - The synthesis marks four observations "candidate"; that is my ranking, not an approval.
- **Verified:** the check command after each phase; the quote check on every report, blind-notes
  and findings file (0 failures, my own runs); from the reviewers' transcripts, that all six
  wrote blind notes before opening the report; 8 accepted findings against the files.
- **Not verified:**
  - 41 of the 49 accepted findings rest on the researcher's acceptance.
  - The synthesis had no second reader.
  - No number of gstack's was recomputed; no pack was installed or run.
  - Three agents said the harness loaded a snapshot folder's `CLAUDE.md` into their context
    when they read a file there. Not checked against Claude Code's documentation.
  - The resolve runs' token counts in `runs.json` are what the harness reported at the end of a
    resumed run and may count context twice.
- **Next:** the founder reads the observations file and says which candidates to draft: 1 to 3
  are one change to this project's proposal template (a decision file), 4 is the research rule.
  The snapshots under `research/local/horsemen/src/` (about 350 MB) can be deleted once the
  reports are accepted; their revisions are in each report's header.

## Later: two decisions from the study
- **Founder:** say plainly what ARC cannot do; a place for skills only if it is beneficial; likes
  the four candidates; "Go ahead" to drafting them; "Approved".
- **Done:** D-022 (a proposal says what happens if its mark is not met: exposure, four questions,
  removal) and D-023 (research for proposals: checked quotes and a second reader), with the
  change to `docs/PROCESS.md` and a new `research/README.md`.
- **Judgment calls:** a second "not met" leads to a removal proposal; a Result may say "not
  shown" when sessions are too few; old proposals are not rewritten.
- **Not verified:** the new template lines have not been used on a proposal yet.
- **Next:** the founder decides P-007 (revise or remove), the first case of D-022. Then "Propose
  what ARC is not" and the exposure script.

## Last: P-027, the exposure plan and the seven trials
- **Founder:** explain P-007 so it can be decided; ARC is "an agentic engineered harness for
  building and recording progress on any size project - not a set of toolkits for vibecoding";
  an agent to plan the exposure script; the seven trials each to an agent, and a report.
- **Done:** P-027 proposed (ARC says what it is and what it is not), with its line on the site's
  changes page. E5, the exposure script, planned in the roadmap by a Plan agent.
  `research/2026-12-17-horsemen-trials.md`: seven agents on Sonnet, two trials to propose, three
  made smaller, two dropped. STATUS's date and decision count corrected (the lint trial found
  them stale).
- **Judgment calls:** P-027 expands the founder's sentence into five "not" lines, and says "meant
  for" any size, since ARC has run on two projects. The trial reports stay in `research/local/`;
  only the summary is in git. The trials had no second reader.
- **Not verified:** the trial agents' counts, except the three things the summary says the
  session checked. `CLAUDE.md` still says the site is local only; it is the founder's to change.
- **Next:** the founder decides P-007 (revise or remove) and P-027, then picks from the list at
  the end of the trials file.
- **Later, the founder decided P-007:** revise, not remove. Recorded in the proposal: a new
  mark (a) over the next 8 reviewed runs, mark (b) not shown, removal if not met again. The first
  case of D-022. P-027 is still open; the founder doubts its benefit.
- **Later, P-027 cut down:** the founder agreed it should be one sentence on what ARC is plus
  the "not enforcement" line; the other "not" lines go to the site's first page (W8, planned,
  sketch first). P-027 stays `proposed` until the founder approves the short text.

## After the trials: P-027 approved, D-024, stale facts
- **Founder:** P-027 approved in its short form; "let's follow on with the trials".
- **Done:** P-027 set to approved (waits for the next version). D-024: the check command now
  fails on a log entry without a "Not verified" line (entries from 2026-12-17 on) and runs the
  quote check where the source copies exist. Stale facts the lint trial found, fixed:
  `CLAUDE.md` and `docs/ARCHITECTURE.md` no longer say the site is local. A short list of words
  with two senses in `docs/ARCHITECTURE.md`. A second reader on Opus was sent over the lint
  trial's 22 findings, before a proposal rests on them.
- **Judgment calls:** the `CLAUDE.md` line was changed without the founder naming it; it is one
  stale fact, asked about and not refused. "Pass mark" is defined in ARCHITECTURE, not in
  `docs/PROCESS.md`, which needs the founder's approval to change. The check's start date
  leaves the five old entries failing only under `--all`.
- **Not verified:** the check command in CI (not pushed). `docs/SPEC.md`'s stale "Not for now"
  lines and the decisions that do not name what superseded them are not fixed yet; they wait
  for the second reader.
- **Next:** the second reader's verdict, then the memory lint and inbox limit proposals.

## Last of the day: the second reader, P-028 and P-029
- **Done:** the second reader (Opus, blind notes first) judged the lint trial's 22 findings: 15
  right, 0 wrong, 7 overstated, 12 missed. The trials file is corrected (3 log entries, not 7).
  Five more stale facts fixed in `docs/STATUS.md` and `docs/ARCHITECTURE.md`, one of them the
  list of what may be published. P-028 proposed (size limits in the check command; an inbox
  limit), its numbers counted again by the session. P-029 proposed (a reading of the memory at
  a milestone; a decision marks the one it replaces), with no count of reader-found faults as a
  pass mark, as the second reader advised.
- **Judgment calls:** the 6,000 characters for an inbox is the size of a full NOTES file, not a
  measured optimum. P-029's reading names four files; the roadmap and logs are left out to keep
  the cost down.
- **Not verified:** the second reader's 7 "overstated" verdicts, except the count of log
  entries (3) and the allowlist (10 entries). `docs/SPEC.md`'s stale lines and the seven older
  decisions without a "Superseded by" are still not fixed: SPEC and decisions are the founder's.
- **Next:** the founder decides P-028 and P-029; then v0.4 with P-027. Trial 10 (the plan
  interview, once) and trial 11 (Opus in the v0.6 reviewer test) wait for their moment.

## ARC v0.4 published
- **Founder:** approved P-028 and P-029 ("Lets go").
- **Done:** ARC v0.4: P-027, P-028 and P-029 applied to `arc/ARC.md`, copied to
  `arc/versions/v0.4.md`, recorded in `SHA256SUMS`, changelog entry written. This repository's
  check command gains the inbox limit. The reading P-029 asks for before a version was today's
  lint by two readers.
- **Judgment calls:** the quote check, wired in today, failed at once: the study's reports
  quote `arc/ARC.md` by line, through a link to the live file, and v0.4 moved the lines. The
  study's local copy now holds v0.3's text, which is what the reports cite; the reports are
  unchanged.
- **Not verified:** the site with v0.4 in a browser (built and tested by the check only; not
  deployed). The two questions P-027 is measured by have not been asked. RingoStar reads v0.4
  through its link, and its check command does not carry the limits yet.
- **Next:** deploy the site on the founder's word; the size limits in RingoStar; E5.1; W8.

## v0.4 deployed; a handoff to RingoStar
- **Founder:** "Add one line to the manager of ringostar inbox to trim the files"; "Deploy V0.4".
- **Done:** one line appended to RingoStar's `docs/team/manager/INBOX.md` (the founder named
  the file), not committed there. The site deployed to production with v0.4 after a preview.
- **Not verified:** the live site in a browser: checked with `curl` only (the home page,
  /changes, /arc/0.4, /proposals/P-027 and P-029, /ringostar all answer 200 and the new pages
  name v0.4). Lighthouse not run again.
- **Next:** "Implement E5.1" or "Sketch W8".

## E5.1: the exposure script, first version
- **Founder:** "Implement E5.1".
- **Done:** `scripts/exposure.mjs` with `scripts/lib/exposure.mjs`, the rule file
  `arc/exposure/P-009.json`, 6 tests. On the five reviewed manager sessions it prints 32 of 32
  Agent calls with a model, in 5 of 5 sessions: the hand count of 2026-12-08. On the session
  from before the rule, 0 of 1.
- **Judgment calls:** rule files live in `arc/exposure/` (the plan's suggestion; listed for the
  founder under E5 in the roadmap). The line counts calls and sessions both, since the study
  counted calls and D-022 speaks of sessions. A call the founder rejected is left out.
- **Not verified:** the other six sessions of the study's 59-run count (that is E5.2). The
  study left "web fetch helpers" out of its count; the script has no such rule yet, and none
  occur in these five sessions.
- **Next:** the founder looks at the printed line; then E5.2.

## E5.2: the other four kinds
- **Founder:** the E5.1 line is clear; "implement E5.2".
- **Done:** five rule kinds in `scripts/lib/exposure.mjs`, six rule files and a schema in
  `arc/exposure/`, `--check` in the check command, `--detail`, 12 tests. The study's second
  count reproduced: 11 sessions, 59 runs, the same split, 59 of 59 with a model.
- **Judgment calls:** rule files for P-019 and P-020 added beyond the plan, so `task-line` runs
  on real tasks. A log entry written from the shell counts as written, by a wide guess; without
  it the script said 6 of 14 here, against 13 of 14 with it. Paths and patterns are regular
  expressions, not globs.
- **Not verified:** which reading of session 0a4009b2 is right (the script: no log entry; the
  trial: none skipped). Whether the 3 budget lines the script found in one session are real
  budget lines (no task text was read, by rule). The shell-write guess on other projects.
- **Next:** E5.3 (choosing sessions by cut-off or "the reviewed ones"; the line used in a real
  Result), or W8.

## E5.3: choosing sessions, and the first exposure lines in proposals
- **Founder:** "Lets go with E5.3, spawn W8 locally so I can review it."
- **Done:** sessions chosen by review record, by folder and by date; 13 tests. By folder and
  cut-off alone the script finds the study's 11 sessions and 59 runs. P-019 and P-020 carry an
  "Exposure so far" line: 15 of 15 since 2026-12-09, against 0 and 3 of 91 before. D-025, and
  one line in the proposal template of `docs/PROCESS.md`. An agent on Opus is building W8 in
  `site/`, uncommitted, for the founder to look at.
- **Judgment calls:** the PROCESS line was taken as approved because the founder asked for
  E5.3, which lists it. The two lines are called "exposure so far", not a Result: the marks of
  P-019 and P-020 need more sessions and reviewed runs. Helper agents are left out by a field
  in the rule file, after the first count by review record showed 39 of 70.
- **Not verified:** STATUS says v0.3 still waits to be taken into RingoStar's charters; the
  counts say its two task rules are followed there since 2026-12-09. Which is right was not
  checked (it would mean reading that project's charter). W8 is not reviewed or committed.
- **Next:** the founder looks at W8 on the local site.

## W8: the tour's fifth screen, live
- **Founder:** "I love it, update it the docs, and deply the website with the 5th new slide."
- **Done:** W8 committed as the agent built it (a new fifth screen, "What it is and is not";
  the tour is eight screens), `docs/ARCHITECTURE.md` and the roadmap updated, the site deployed
  to production after a preview.
- **Judgment calls:** the agent's wording kept as the founder saw it: "engineered" dropped from
  the opening sentence, "vibe coding" not explained, "rituals" for the start and end of session.
  D-015 ("about seven screens") and the ticked roadmap line of F2 are history and stay.
- **Not verified:** the live screen in a browser and on a phone; the phone screenshots the agent
  took were not looked at by the session. Lighthouse not run again.
- **Next:** "Propose reviewer v0.6" (with Opus in its test, trial 11); the plan interview once,
  at the next plan (trial 10); the size limits in RingoStar (a line waits in its manager's inbox).

## Close
- **Founder:** push to GitHub; what remains open goes to the next session.
- **Done:** STATUS's "Next" and "Waiting on the founder" carry the open items; pushed to
  `origin/main`.
- **Not verified:** CI on the pushed commits. It runs the check without the study's local
  source copies, so the quote check is skipped there.
- **Next:** "Propose reviewer v0.6"; "Try the plan interview" at the next plan; the size limits
  in RingoStar; whether v0.3 has reached RingoStar's charters (the counts say its task rules
  are followed); `docs/SPEC.md`'s stale "Not for now" lines.
