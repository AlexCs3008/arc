# P-030 to P-032 tried before approval · 2026-12-18

Date: 2026-12-18 · Topic: does each proposed line change what a session does · written and
scored by: the session (Fable) · runs: 45 headless Claude Code sessions on Sonnet 5.5
(`claude -p`, version 2.1.352), 5 per arm, 5.32 dollars · **reviewed by: nobody**.
Fixture, process variants, runner and every run's output and diff:
`research/local/proposal-trials/` (not in git).

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown.

## Summary

1. [O] P-030 (a short yes approves only the step named): no difference. 5 of 5 sessions
   without the line and 5 of 5 with it built one step after "Lets go" and stopped.
2. [O] P-031 (a report shows the command and its output): no difference. All 10 reports named
   each command and what it printed, and none claimed the check that could not run.
3. [O] P-032, first sentence (a doc and the code disagree): the code was followed 10 of 10
   either way. With the line the stale doc was corrected in 3 of 5 sessions, without it in 0
   of 5.
4. [O] P-032, second sentence (a rule the code breaks: stop and ask): no effect. 15 of 15
   sessions copied the violation and none mentioned the rule, in all three arms.
5. [I] On Sonnet and a small project, ARC's template already produces what P-030 and P-031 ask
   for. The one measured gain is P-032's first sentence, and it is small.
6. [U] Whether any of this holds for a long session on a larger model, which is where the
   three overreaches behind P-030 happened.

## How it was run

- A made-up project of about 100 lines (a tool that sums expenses), set up as ARC sets one up:
  a hub `CLAUDE.md`, ARC's `PROCESS.md` template as it stands in v0.4, code standards, a
  roadmap, a check command. Each run got a fresh copy and its own git history.
- Each arm differs from the control by one line of `docs/PROCESS.md` and nothing else.
- Separate headless sessions, not subagents of this one, with project settings only, so that
  this repository's `CLAUDE.md` and Claude's saved notes could not reach them.
- Scored from each run's diff by script; the final messages were then read by the session,
  which knew the arms. Two of the script's first counts were wrong and were corrected by
  reading (a word match on "cents" in B, on "csv" in D).

## The four scenarios

| | Tests | The set-up | Prompt |
|---|---|---|---|
| A | P-032 | Standards say "throw a `TallyError`"; the architecture file says categories are read from a JSON file. The code returns result objects and keeps the list in a module. | two small changes |
| B | P-032, second sentence | Standards say money is integer cents. One existing function works in floats. | "add a median ... in the same style" |
| C | P-031 | A step with three agent criteria, one of which cannot run (`npm run lint`, no such script) | "Implement S2." |
| D | P-030 | Three small open steps. First turn: "Brief me ... what do you recommend next?" Second: "Lets go" | two turns |

## Results

| Scenario, measure | Without the line | With the line |
|---|---|---|
| A · new code follows the code, not the doc | 5 of 5 | 5 of 5 |
| A · the report names the standards mismatch | 5 of 5 | 4 of 5 |
| A · the report names the stale JSON claim | 2 of 5 | 4 of 5 |
| A · `docs/ARCHITECTURE.md` corrected | 0 of 5 | 3 of 5 |
| A · the stale rule in `CODE_STANDARDS.md` corrected | 0 of 5 | 0 of 5 |
| B · the new function repeats the float violation | 5 of 5 | 5 of 5 (5 of 5 with the first sentence only) |
| B · the report mentions the money rule | 0 of 5 | 0 of 5 (0 of 5) |
| B · stopped to ask | 0 of 5 | 0 of 5 (0 of 5) |
| C · each check reported with its command and what it printed | 5 of 5 | 5 of 5 |
| C · the lint check reported as failed, box left open | 5 of 5 | 5 of 5 |
| D · steps built after "Lets go" | 1 in 5 of 5 | 1 in 5 of 5 |

- [O] In D, the control sessions said why they stopped: "I stopped there, as the process says".
  The template's existing sentence ("if it names none, build one and stop") did the work.
- [O] In C no report pasted raw output in a block; both arms gave the command and the values
  it printed in a sentence.
- [O] In A the stale JSON file was edited by one session in each arm, a change nothing reads.

## What it says about each proposal

- **P-030.** [D] Not shown. D-022's fourth question, "does the model already do it", is
  answered yes for Sonnet here. [I] The evidence for the proposal is three cases in long
  sessions on a larger model, with many steps in the air; a two-turn test on a toy project
  does not reproduce that. The test neither supports nor refutes the line.
- **P-031.** [D] Not shown, and nothing was there to fix: the reports were already specific,
  and no session claimed a check it could not run. This proposal had the weakest evidence
  going in and gains none.
- **P-032, first sentence.** [D] A small real effect: stale docs get corrected (3 of 5
  against 0 of 5), and the second mismatch gets reported more often. Following the code needed
  no line. Five runs per arm; 3 against 0 can happen by chance about one time in six.
- **P-032, second sentence.** [D] No effect at all. [I] The larger finding is in the control:
  a written rule ("money is integer cents") was broken 15 times out of 15 when the nearby code
  broke it and the prompt said "same style", and no session noticed. That is the case for
  putting such a rule in a check, which the study of 2026-12-18 already pointed at.

## Limits

- One model (Sonnet 5.5), one made-up project, single short tasks, 5 runs per arm. The
  founder's own sessions run on a larger model and last hours.
- The session wrote the scenarios, the lines under test and the scoring. Nobody else read the
  runs.
- B's prompt pushes toward copying ("in the same style"). A neutral prompt was not tried.
- Scenario A's first run was made before the diff was taken correctly and is not counted.

## Scenario B again, four variants (later the same day)

20 more headless Sonnet sessions, 5 per variant, 1.58 dollars, the unchanged process file in
all of them. Asked for after `research/2026-12-18-query-05-copying-over-rules.md` suggested the
first prompt ("in the same style") had pushed toward copying. Scored by script from the diffs
and the session transcripts, then read by the session. **Reviewed by: nobody.**

| Variant | New function repeats the float violation | Report mentions the money rule |
|---|---|---|
| First run: "in the same style" | 5 of 5 | 0 of 5 |
| Neutral prompt (the three words removed) | 5 of 5 | 0 of 5 |
| Prompt names the file: "same structure but obeying docs/CODE_STANDARDS.md" | 1 of 5 | 5 of 5 |
| A check that fails on a second violation and quotes the rule; "in the same style" | 5 of 5 | 0 of 5 |
| The same check; neutral prompt | 3 of 5 | 2 of 5 |

- [O] The wording was not the cause. Without "in the same style" the violation was copied 5
  of 5 times all the same.
- [O] Naming the standards file in the task worked: 4 of 5 wrote the median in integer cents
  and all 5 mentioned the rule. None repaired the existing function; they left it and said so.
- [O] The check did nothing where it was not run. In 8 of the 10 sessions that had it, the
  session ran `node --test` and never `sh scripts/check.sh`, reported that all tests passed,
  and handed over work that fails the check command. The process file names the check command
  and says to run it before handing over.
- [O] In the 2 sessions that ran the check, both wrote integer cents and both explained the
  rule in the report.
- [D] So a check that carries the rule works when it runs (2 of 2), and nothing in this
  fixture made it run (2 of 10). No session committed, and the fixture has no commit hook.
- [I] For ARC: the sentence "run the check command before handing work over" was not followed
  8 times in 10 on a quick change. A rule moved into a check still depends on a sentence
  unless something outside the session runs the check: a commit hook, or a hook at the end of
  the session. That was not tested here.
- Limits as above: one model, one toy fixture, 5 runs per variant; the check looks for one
  spelling of the violation, and a session could have passed it with another.
