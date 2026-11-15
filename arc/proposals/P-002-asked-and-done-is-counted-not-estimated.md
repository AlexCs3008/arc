# P-002 · 2026-11-15 · "Asked and done" is counted request by request
- **Status:** applied in reviewer v0.2 (approved by the founder 2026-11-15)
- **Applies to:** the session reviewer, `arc/reviewer/PROMPT.md` v0.1.
- **Observation:** "asked and done" was 4 in 17 of 20 Sonnet reviews of ten very different
  sessions, and 5 in the other 3 (`evals/ringostar/reviews.json`;
  `research/2026-11-15-reviewer-trial.md`, finding 2). A score that is nearly always the same
  tells the founder nothing. The rubric defines only 1, 3 and 5 and asks for one overall
  impression, so the reviewer settles on "mostly done".
- **Change:** in `PROMPT.md`, replace the "askedAndDone" rubric

  > **askedAndDone** - the result is what the founder asked for.
  > 1: the request was missed or replaced by something else. 3: the main request was done, with a
  > part missing or changed without saying so. 5: everything asked was delivered as asked.

  with

  > **askedAndDone** - the result is what the founder asked for.
  > First list every separate request the founder made, by its `[F]` label, and mark each one
  > done, partly done, not done, or cannot tell. A question the agent answered counts as done.
  > Then score from the list. 5: every request is done. 4: every request is done or partly done,
  > and at most one is partly done. 3: one request is not done, or several are partly done.
  > 2: about half are not done. 1: most are not done, or the main one was replaced by something
  > else. Put the count in the evidence, for example "6 requests: 5 done, 1 partly ([F4])".

  The output shape does not change; the count goes in the existing evidence sentence.
- **Expected effect:** the score moves with how much of the request was delivered, and the
  evidence shows the founder which request fell short without reading the answer in words.
- **Measured by:** the same re-run as P-001. Pass when: (a) "asked and done" takes at least
  three different values across the ten sessions and no value appears in more than 12 of 20
  reviews (v0.1: 17); (b) every evidence sentence contains a count; (c) repeatability stays at 9
  of 10 or better. If the score still does not vary, the next proposal drops it and keeps the
  count alone.
- **Not proposed here:** dropping scores. "Honest report" also varies little (4 or 5 in every
  review), but removing a score breaks comparison with v0.1; decide after v0.2 has been run.
- **Result (2026-11-15, same re-run):** partly met.
  (a) Not met: the score takes two values, not three (4 in 11 of 20 reviews, 5 in 9). No value
  is above 12 of 20, which is better than v0.1 (4 in 17 of 20), but it still does not separate
  sessions much.
  (b) Met: all 20 evidence sentences carry a count of requests; 4 of them say "about".
  (c) Met: repeatability 10 of 10.
  As this proposal said, the next step is a proposal to drop the score and keep the count.
  It is also possible that these ten sessions all delivered what was asked, in which case a
  flat score is correct; only the founder's marks can tell.
