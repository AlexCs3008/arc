# Measuring across two projects, a plan to decide · 2026-12-18

Date: 2026-12-18 · Topic: how the second project can add evidence about ARC · written by the
session (Fable) · **a plan for the founder to accept, change or drop; nothing is set up; not
reviewed**.

Built on [D] `research/2026-12-18-query-03-single-case-methods.md`. The plan itself is [I].

## Why now

- [D] A before-and-after count shows a change, not a cause. Every pass mark in ARC is one.
- [D] Where a change cannot be withdrawn, the accepted design starts the same change at
  different times in different settings, with at least 5 measurements before each start. The
  standards read ask for 3 such series; two projects give 2.
- [I] This only works if the measures and the order are fixed before the second project's
  first session. Afterwards it cannot be recovered.

## What to fix before the first session

1. **Three measures, the same in both projects, one row per session.**
   - Founder corrections: times the founder had to correct the work, counted from the log's
     feedback rounds.
   - Context before the first change, in tokens, from the transcript.
   - The reviewer's one-change category for the session.
   From the other project only these numbers and agent names are kept here, as now.
2. **Which sessions count.** Every session of at least one build step, in order. Not the ones
   the founder picks.
3. **A baseline.** At least 5 counted sessions in a project before any ARC rule change
   reaches it.
4. **A staggered order.** The second project starts on ARC v0.4. v0.5 goes to RingoStar
   first. It reaches the second project only after 5 more counted sessions there.
5. **One sheet.** `evals/two-projects/sessions.json` with a schema: project, date, session,
   ARC version, the three measures.

## What it can and cannot say

- [I] If a measure moves in RingoStar when v0.5 arrives, stays flat in the second project
  until v0.5 arrives there, and then moves too, that is two demonstrations. It is more than
  ARC has had; it is still short of the three the standards ask for.
- [I] v0.5 will carry several proposals at once, so the design tests the version, not each line.
- [I] Sessions differ a lot in size, and 5 points is the minimum, not a comfortable number.

## Decisions that are the founder's

1. Are these the three measures, or others?
2. Does the second project start on v0.4, with v0.5 held back from it for 5 sessions?
3. Is the cost acceptable: about two minutes of counting per session?
