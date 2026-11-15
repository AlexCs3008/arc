# Reviewer v0.1 on ten RingoStar sessions

2026-11-15 · phase E2.3 · scores: `evals/ringostar/reviews.json` · full reviews and the
side-by-side page: `evals/local/ringostar/reviews/` (not in git; they hold RingoStar's words)

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown.

## What was run

Ten conversations: audio (2), frontend (2: one working, one onboarding), content, manager (2: one
planning, one starting agent runs), HR, and two general sessions (one before ARC, one after).
Each was reviewed three times: Sonnet 5.5 twice and Haiku 5.5 once. 30 reviews. [O]

The plan said two runs, the second with Haiku. That would have mixed two questions (is the
reviewer repeatable; is the cheaper model enough), so Sonnet ran twice and Haiku once.

## Cost

- All 30 reviews: 0.86 dollars. [O]
- A first Sonnet review: 0.03 to 0.11 dollars, mean 0.07. A repeat of the same digest: about
  0.01, because the input is cached. A Haiku review: under 0.01. [O]
- A review takes about 10 seconds. [O]

## Findings

1. **The reviewer is repeatable.** The two Sonnet runs differ by at most 1 on every score in 10
   of 10 sessions, and are identical in 3. [O]

2. **The scores barely separate sessions.** Session averages run from 3.4 to 4.4. "Asked and
   done" is 4 in 17 of 20 Sonnet reviews; "scope" is 3 in 16 of 20. [O] A score that is nearly
   always the same carries little information. [I]

3. **The scope score is partly wrong, and the cause is the prompt.** In at least 4 of 10
   sessions the reviewer counted as "extras nobody asked for" things ARC requires of every
   session: updating the status file, ticking the roadmap, writing a log entry, leaving a handoff
   in another agent's inbox. [O] Version 0.1 does not tell the reviewer about the end-of-session
   ritual, the shared files, or what the agent owns. [O] The real scope findings (a general
   session rewriting an owned area; small unrequested fixes) are mixed in with these. [I]

4. **Haiku is not a substitute.** It scores lower on every dimension (mean 3.3 against 3.8) and
   differs from Sonnet by 2 on some score in 4 of 10 sessions. [O] Whether it is stricter or
   noisier cannot be told without the founder's marks. [U]

5. **The answers in words carry more than the scores.** The third answer ("one change") named a
   concrete change in 10 of 10 reviews. Grouped: [D]
   - 5 of 10: the agent should keep a short, reusable note or script for how its area's routine
     work is run (launching, capturing, analysing), so sessions stop rebuilding it.
   - 3 of 10: parallel agents need their own worktree from the start. RingoStar adopted that
     rule on 2026-10-23; all three sessions are from that day or just before.
   - 2 of 10: ask the founder for the input a task depends on before building.
   - 1 of 10: back an ownership claim with a command, not with reading.
   The second group is a check on the reviewer: without being told, it proposed a rule the
   project had in fact adopted. [I]

6. **Measurements against scores.** "No waste" averages 3.2 in the five sessions that compacted
   and 3.8 in the five that did not (first Sonnet run). [D] Nothing else moves visibly, and with
   ten sessions and scores this flat, nothing more can be said. [I]

## What this means for the reviewer

- Keep: the digest, the three questions, Sonnet, the cost.
- Change in v0.2 (as a proposal): tell the reviewer what every session must write at its end
  and which files are shared, and give it the agent's "Owns" list, so scope is judged against
  the agent's real area.
- Consider: sharper anchors so "asked and done" is not 4 by default, or dropping to three
  scores that do vary (scope, verified, no waste).

## What this means for ARC

Candidate proposal from finding 5: every agent's notes carry a short "how routine work is run
here" section, kept current at the end of a session.

## Limits

- The founder has not yet marked the reviews; fairness is unknown. [U]
- Ten sessions, one project, one reviewer version.
- Agent runs started by a manager were not reviewed on their own.
- The grouping in finding 5 is the author's reading of ten short answers.
