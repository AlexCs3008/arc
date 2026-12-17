# The four horsemen: the seven trials, scrutinized

2026-12-17 · Research · asked by the founder: each of the seven trials of
`research/2026-12-17-horsemen-observations-for-arc.md` (section 3, items 5 to 11) given to an
agent of its own, to run as far as reading and scratch files allow and to say honestly whether
it is worth a proposal. Seven agents on Sonnet, about 3 to 4 minutes and about 100,000 tokens
each. Their full reports and scratch files are in `research/local/trials/` (not in git).
This file is the session's summary of them. No report had a second reader (D-023 asks for one
only when research feeds a proposal; see "What is checked").

Labels: **[O]** observed: in a trial's report (named by its number) or checked by the session ·
**[D]** derived · **[I]** the session's judgment · **[U]** unknown.

## The verdicts

| Trial | The agent's verdict | In one line |
|---|---|---|
| 5 · A skipped rule becomes a check | Change it | Propose the one check it built; drop the table of rules and enforcers. |
| 6 · A memory lint | Propose it | One pass found 22 faults; a script for the mechanical kinds and a reading before each published version. |
| 7 · Context cost at session start | Drop it | ARC's own text is about 2% of a session's first context. A smaller change survives: a limit for inbox files. |
| 8 · A glossary | Change it | No glossary in ARC. Fix the three worst terms where they are used. |
| 9 · A Stop hook for the end ritual | Drop it | The ritual was skipped 0 times in 14 sessions; the hook would have blocked 5 of them mid-task. |
| 10 · An interview in Plan mode | Not yet | Try it once by hand; a prompt is ready. Not into ARC's text. |
| 11 · A reviewer change on a second model | Change it | Do it with reviewer v0.6, not before; about 8 dollars. |

[D] Two to propose, three changed into something smaller, two dropped.

[I] The pattern is the study's own lesson turned on ARC. The two that survived found real faults
in this repository's files (5 and 6). The two that were dropped measured first whether the
problem exists, and it does not (7 and 9). That is the "exposure before outcome" habit of D-022,
used on ideas before they become rules.

## Trial by trial

### 5 · A skipped rule becomes a check
- [O] The agent listed 53 rules this project gives its agents (`CLAUDE.md`, `docs/PROCESS.md`,
  `docs/CODE_STANDARDS.md`, `arc/ARC.md`): 11 enforced, 6 partly, 36 by nothing. Of the 36, it
  judges 12 could be checked by a script and 24 are judgment (trial 5).
- [O] The best-evidenced broken rule: ARC's principle 3, a log entry says what was not verified.
  5 of 38 entries in `docs/log/` have no such line, four of them from 2026-12-08, two of those
  proposal sessions that wrote "Not done" instead. Its scratch check fails on all five and
  passes the rest. Checked by the session: the script prints "5 of 38 entries fail" and its 9
  tests pass.
- [O] Also found: `scripts/check-quotes.mjs` (D-023, today) is run by no hook and no check; the
  pre-commit hook exists only after `lefthook install` in each clone; 9 of 25 commits that
  touched `scripts/` changed no test, a rule too loose to check as written (trial 5).
- [O] Why no table: it would be one more file to keep true, and 24 of its rows could only say
  "nothing". The agent prefers a one-time audit in a project's first month (trial 5).
- [I] Agree. The check is small and proven on past cases. Its limit is the agent's own: it
  proves the line exists, not that it is true, and a session with nothing to verify must write
  "nothing".
- If proposed: a line in `scripts/check.sh` here (this project, a decision file). For ARC, one
  sentence at most, and only after a second project has such a case.

### 6 · A memory lint
- [O] One pass over this repository's memory files: 22 faults in about 140 claims, paths and
  links looked at. 15 certain, 6 likely, 1 maybe. A script alone could find 5, half-find 3; 14
  need a reader (trial 6).
- [O] The worst are in the files a session reads first. Checked by the session:
  - `CLAUDE.md` says the site is "first version, local only"; it has been public since November.
  - `docs/STATUS.md` was dated 2026-12-10 and named decisions "D-001 to D-020" while this session
    was writing D-022 and D-023 into the same folder. The session's own miss; fixed with this
    file.
- [O] Others (trial 6, not checked by the session): `docs/ARCHITECTURE.md` says "not deployed"
  and "ARC is still v0.1"; `docs/SPEC.md` lists as "not for now" two things D-019 and D-021
  later built; seven newer decisions supersede or widen older ones whose files do not say so;
  12 founder's boxes open for more than 14 days, the oldest 32; "Safari, Firefox, a real phone"
  written as not verified in log entries and never closed.
- [O] What it adds to the size limits: a limit counts lines and cannot say a line is false. Both
  files with the worst faults are inside their limits (trial 6).
- [O] A second reader on Opus went over the 22 findings the same day, blind notes first
  (`research/local/trials/06-memory-lint/second-reader.md`): 15 right, 0 wrong, 7 overstated,
  and 12 faults the first reader missed, 5 of them material. Among the overstated: the browser
  check is in 3 log entries, not 7 (recounted by the session: 3); two scripts called "named in
  no memory file" are named; one fault was counted twice. Among the missed: `docs/STATUS.md`
  said the proposal process had been used only up to ARC v0.2, and `docs/ARCHITECTURE.md`
  listed 8 of the 10 allowlist entries and then "everything else is private" (checked by the
  session against `site/allowlist.json`; both fixed).
- [D] So the list holds as evidence that a reading finds real faults nothing else catches. It
  does not hold as a count: two readers agreed on the large faults and each found about five
  the other missed. A pass mark that counts faults would measure the reader.
- [O] Cost of the pass: about 30 tool calls and 115,000 tokens (the harness's count).
- [I] The strongest result of the seven. The faults are real, they sit where every session
  starts, and nothing ARC has today would find them.
- If proposed: for ARC, Layer 5 gains a lint before each published version or milestone (not
  every session), and Layer 3 a line that a newer decision marks the one it replaces. Scope:
  every project. For this project, a script in the check command for the mechanical kinds (the
  snapshot's date, dangling numbers, overdue boxes); the agent's path scan gave about 35 false
  alarms, so it needs skip rules.

### 7 · Context cost at session start
- [O] In this repository, what loads by itself for ARC (`CLAUDE.md` and the memory index) is
  about 1,155 tokens. The first assistant message of five recent sessions carried 46,423 to
  50,857 tokens. Three sessions in the home folder with no ARC at all started at 47,772 to
  50,109 (trial 7).
- [D] So ARC is about 2% of the first context before any reading, and about 8% to 13% after the
  start-of-session reads (4,033 to 6,291 tokens). The rest is the harness and the founder's own
  setup.
- [O] Line limits do not track tokens, and are not checked where they matter. In RingoStar, 4 of
  8 NOTES files are over the 60-line limit (95 to 330 lines), and one inbox file is 44 lines
  and 29,816 bytes, larger than its NOTES. ARC sets no limit for an inbox. RingoStar's hook
  runs no size check; this repository's check has a NOTES loop and no NOTES files (trial 7).
- [O] ARC's four descriptions that load in every project (two commands, two agents) come to
  about 208 tokens; gstack's default install is about 2,207 (trial 7).
- [I] Agree with dropping the token number. The useful finding is the other one: ARC's size
  limits are in its text and in this repository's check, and not in the one project that has
  the files they are for. That is observation 1 of 2026-11-15, still true.
- If proposed: a size limit for inbox files in ARC's "Keeping it small", counted in bytes as
  well as lines; and the size check as part of what ARC's Layer 0 sets up, so a project has it.

### 8 · A glossary
- [O] 11 terms have more than one meaning here. "Mark" has five senses, "review" five, "record"
  four. "Pass mark" is used in 32 files and defined in none. "Snapshot" means a rewritten memory
  file in ARC and, since today, a copy of an outside source in `research/README.md` (trial 8).
- [O] The cost found: 7 places stop to explain a term again, 5 of them the two meanings of
  "ARC". Cases where a misread word cost work: 0, in the logs, decisions and reviews (trial 8).
- [O] A drafted glossary is 39 lines, about 450 tokens: too much to read at every session start
  under principle 1 (trial 8).
- [I] Agree: no glossary file. The wobble is real and nobody has paid for it yet.
- Instead: one line defining "pass mark" in `docs/PROCESS.md`; "source copy" for "snapshot" in
  `research/README.md`; one line on review, record and mark in `docs/ARCHITECTURE.md`. Small
  fixes to this project's files.

### 9 · A Stop hook for the end ritual
- [O] Is the ritual skipped? Of the 14 sessions of this repository whose transcripts remain, 0
  left changes without a log entry. RingoStar: 0 of 17 days with code commits lack a log entry;
  1 of 43 review records names a missing log, a run that ended mid-work (trial 9).
- [O] What the hook would do: Claude Code's `Stop` event fires at the end of every turn, not of
  the session (the agent names the hooks reference). Replayed over the 14 sessions, its scratch
  hook would have blocked 5 of them mid-task, each of which wrote its log later anyway, and it
  would have pushed an early log entry that records the plan and not the result (trial 9). Its
  9 tests pass (checked by the session).
- [I] Agree with dropping it. This is the clearest case in the set of a rule that is followed
  and needs no enforcer. It also settles part of the study's question 5: "move a skipped rule
  into a check" applies to rules that are skipped, and this one is not.
- What would reopen it: about 3 missed logs in the next 15 sessions (trial 9).

### 10 · An interview in Plan mode
- [O] Of 9 plans in the roadmap, 4 were changed because the founder meant something else, plus
  one build redone. Judged afterwards, one question first would clearly have caught 1 of the 5,
  maybe 3 more. Almost every correction cost one commit or none; the site's first plan cost up
  to nine, part of which the founder needed in order to see a real page (trial 10).
- [O] In 5 plans the "Decisions for your review" lists held 31 items: 16 real choices for the
  founder, 12 technical calls the agent could make, 3 facts. The corrections that did happen
  (a look, a shape, what a slide shows) were on no list (trial 10).
- [O] A correction to the study: "make a reasonable choice and record it" sits under Building,
  "When blocked". Plan mode has no such sentence, so an interview before a plan does not
  conflict with it (trial 10).
- [I] Agree with "not yet". The corrections were mostly things the founder knew only on seeing
  them, and those no interview catches.
- To try once: `research/local/trials/10-plan-interview/PROCEDURE.md` (15 lines: rounds, a
  recommended answer with every question, facts looked up and not asked, at most three rounds,
  no questions in a background run) and the prompt in section 4 of the trial's report.

### 11 · A reviewer change on a second model
- [O] A correction to the study: the "second run on Haiku" it called planned was done on
  2026-11-15, on reviewer v0.1 only (10 sessions). "Haiku is not enough" rests on that one run.
  No version since has been tried on a second model (trial 11).
- [O] The existing data cannot answer whether a change that helps the reviewer on Sonnet helps
  on another model: the only other second-model reviews are 5 by Opus, where model and version
  changed together. Nor whether the reviewer is fair across the models that produced the
  sessions: all 27 founder's marks are "fair" and every marked review was made by Sonnet
  (trial 11).
- [O] The plan: 60 Opus reviews of 15 planted copies, v0.4 against v0.5, about 8 dollars (allow
  12), with the pass mark written first. It needs a small flag in `scripts/planted-flaws.mjs`
  to run an older reviewer text (trial 11).
- [I] Agree with waiting for v0.6: the roadmap already asks for new faults on new runs for that
  test, so adding Opus to it costs only the Opus side.

## What is checked, and what is not

- [O] Checked by the session: trial 5's script and its tests; trial 9's tests; three of trial
  6's faults against the files; that every agent wrote only inside `research/local/trials/`
  (`git status` shows nothing else changed).
- [O] Not checked: every other number above is one agent's count on Sonnet with no second
  reader. Trials 9 and 10 judge past sessions after the fact, which favours whatever they
  conclude. Trial 7's token figures use a characters-per-token rule, not a tokenizer.
- [O] Trial 6 had a second reader afterwards (above), and P-029 rests on it. P-028 rests on
  trial 7's line and byte counts, which the session counted again.

## What the session suggests, in order

1. **Fix what the lint found**, starting with `CLAUDE.md` ("local only") and
   `docs/ARCHITECTURE.md`. No proposal needed; they are stale facts. `CLAUDE.md` is the
   founder's to approve.
2. **Wire two checks into the check command** (a decision file for this project): trial 5's
   log-entry check, and `check-quotes.mjs` on research files that carry evidence lines.
3. **Propose the memory lint for ARC** (Layer 5 and Layer 3), after a second reader has gone
   over trial 6's findings.
4. **Propose the inbox limit and the size check in Layer 0** (from trial 7).
5. **Three one-line fixes to terms** (from trial 8).
6. **Try the plan interview once**, when the founder next plans something.
7. **Add Opus to the v0.6 reviewer test.**
8. Dropped: the token gate, the Stop hook, the glossary file, the table of rules and enforcers.
