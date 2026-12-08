# P-013 · 2026-12-08 · The reviewer sees the whole final report
- **Status:** applied in reviewer v0.4 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.3: the digest script (`scripts/lib/digest.mjs`) and
  one sentence of `arc/reviewer/PROMPT.md`. First of five for reviewer v0.4 (P-013 to P-017);
  each can be approved alone.
- **Observation:** the digest cuts the last agent message and a run's `REPORT` at 3,000
  characters, and shorter when the digest is large
  (`research/2026-12-08-new-reviews.md`, "Candidate changes to the reviewer", item 1).
  - 13 of the 29 records of 2026-11-29 to 2026-12-08 had their final report cut, losing 915 to
    9,100 characters: 12 of the 15 runs and 1 manager session. Before, 5 of 11.
  - Two of the three "asked and done" 3s in the set rest on a cut report (12-03-02-audio, which
    lost 6,404 of 9,442 characters, and 12-08-03-frontend), and two "verified" 4s say what the
    reviewer could not see (12-03-02-audio, 12-07-05-audio).
  - "Verified" 5 fell from 5 of 8 runs to 1 of 15. The rubric's 5 asks that what could not be
    checked is named, and reports name it at the end, where the cut falls. How much of the fall
    is the cut is not known.
  - The digests of runs are far below the 40,000-token budget (2,275 to 8,794 tokens in P-005's
    measurement), so the cut saves nothing that is needed.
- **Change:**
  1. In `buildDigest`, the final report is kept whole up to 12,000 characters: the last `[A]`
     message of a session or run, and the last message before each founder prompt as today.
     A `REPORT` inside a manager's run block keeps 3,000 characters, because a manager's digest
     can hold ten of them.
  2. When the digest is over budget, other lines are shortened first (tool lines collapsed,
     earlier agent messages cut); the final report is the last thing to be cut.
  3. A report that is still cut ends with `[report cut: <n> more characters]`, and the digest's
     `MEASUREMENTS` gain `reportCutChars` (0 when whole), stored in the record.
  4. In `PROMPT.md`, "What you are given", the `[A]` line becomes:

     > - `[A1]`, `[A2]`, ...: what the agent wrote. Long messages are cut; the last message
     >   before the founder speaks again is the agent's report and is kept whole unless it ends
     >   with `[report cut]`. When it does, do not lower a score for what the missing part may
     >   have said; give 0 where you cannot tell.
- **Expected effect:** scores for "asked and done" and "verified" rest on the report the agent
  wrote, not on its first 3,000 characters.
- **Measured by:** right after publishing, with no new session needed: (a) the digests of the 13
  cut records are rebuilt; `reportCutChars` is 0 in at least 12 of 13 and every digest stays
  under 40,000 tokens. (b) Three cut runs (12-03-02-audio, 12-07-05-audio, 12-08-03-frontend)
  are reviewed again under v0.4 as comparisons (P-016 keeps their records and marks); recorded:
  the change in "asked and done" and "verified", and whether the evidence still says it could
  not see something (2 of 3 now). No pass mark on the direction: a whole report can also lower
  a score. (c) In the next 10 reviewed runs, reports cut: at most 1 (12 of 15 now). About 30
  cents for (b).
- **Not proposed here:** a summary of the report written by a model before the review; it adds
  cost and a second reader between the agent's words and the reviewer.
- **Result (2026-12-08, right after publishing; comparisons made with `--model sonnet`, P-016):**
  (a) and (b) done, (c) open.
  (a) Met: the digests of the 29 records of 2026-11-29 to 2026-12-08 were built again. Final
  reports cut: 1 of the 13 that were cut before (12-04-02-frontend, 100 characters over), 0 of
  the other 16. Largest digest 33,139 tokens (12-03-01-manager); every one under 40,000.
  (b) Recorded, three runs reviewed again: "asked and done" 3 to 4 (12-03-02-audio), 4 to 4
  (12-07-05-audio), 3 to 3 (12-08-03-frontend); "verified" 4 to 5, 4 to 5 and 3 to 4. No
  evidence line says it could not see the report, 0 of 3 (2 of 3 before). The same three
  reviews also ran under P-015's new "no waste" text, so the two changes are not separated.
  Across all eight Sonnet comparisons of runs made today, "verified" is 5 in 5 (1 of 15 in
  their records). 29 cents.
  (c) Open: reports cut in the next 10 reviewed runs.
