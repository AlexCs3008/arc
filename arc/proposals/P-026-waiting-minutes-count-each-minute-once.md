# P-026 · 2026-12-08 · Waiting minutes count each minute once, and a manager's wait for its runs apart
- **Status:** applied in reviewer v0.5 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.4: `scripts/lib/transcript.mjs`, the digest's
  `MEASUREMENTS` and `record.schema.json`. No change to the rubrics. Sixth of six for reviewer
  v0.5 (P-021 to P-026); each can be approved alone.
- **Observation:** `longCommandMinutes` cannot be compared across sessions as it stands
  (P-015, Result).
  - It sums every call that took more than 60 seconds, so two commands that run at the same
    time count twice, and a manager's call that starts a run counts the whole run.
  - It passes the active minutes: 199 against 127 in 12-08-03-frontend, 542 against 122 in
    12-02-01-manager.
  - Part of that gap is not a fault: active minutes leave out any pause of five minutes or
    more, and a long command is such a pause. So the two numbers were never comparable, and
    the record does not say so.
- **Change:**
  1. `longCommandMinutes` becomes the minutes covered by at least one long command: overlapping
     calls are merged before they are summed. `longCommands` stays the count of calls.
  2. Calls that start an agent run are left out of both and counted in two new numbers,
     `runWaitMinutes` and `runWaits`, merged the same way. A session with no runs has 0 in
     both.
  3. The record gains `spanMinutes`, the minutes from the first line to the last, and the
     changelog says that waiting is read against the span, not against active minutes.
  4. Older records are left as they are; the scripts that read records accept both.
- **Scope:** every project. These are numbers computed from a transcript, the same in any
  project.
- **Expected effect:** the minutes a session lost to waiting can be followed from version to
  version and compared between a run and its manager.
- **Measured by:** right after publishing, with no model use: (a) the numbers of every
  RingoStar record are computed again and `longCommandMinutes` plus `runWaitMinutes` is at
  most `spanMinutes` in all of them; (b) for 12-08-03-frontend and 12-02-01-manager the old
  and new values are written in the Result line; (c) a test with two overlapping commands and
  one run call, shown to fail once.
- **Not proposed here:** counting commands sent to the background, which return at once; the
  limit stays as stated in v0.4.
- **Result (2026-12-08, right after publishing, no model):** (a) met; (b) below; (c) done.
  Built as proposed, and two of its three parts do little.
  (a) Over the 40 records, `longCommandMinutes` plus `runWaitMinutes` is at most `spanMinutes`
  in all 40.
  (b) 12-08-03-frontend: 199 to 197 minutes, against a span of 209 (active 127).
  12-02-01-manager: 542 to 543 (rounding), against a span of 988 (active 125). So overlap
  was never the cause; the numbers looked too large only because they were read against
  active minutes.
  `runWaitMinutes` is 0 in 38 of the 40 records and 1 in two. The managers' long waits are
  shell commands (14 of the 15 long calls in 12-02-01-manager), not the calls that start a
  run, which return at once. A manager's wait for its runs is still inside
  `longCommandMinutes`. Telling a waiting command from a working one would need the
  command's text, which is not proposed.
  (c) The test fails with the merge broken and passes restored. The public
  `evals/ringostar/sessions.json` was recomputed: 13 of 151 sessions change their minutes.
