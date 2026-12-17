# D-024 · 2026-12-17 · A rule broken twice becomes a check; the first is the log entry's "Not verified" line
- **Why:** three of the four packs studied on 2026-12-17 turn a rule an agent skipped into a
  check. A trial listed 53 rules this project gives its agents: 11 enforced, 6 partly, 36 by
  nothing, of which about 12 could be checked by a script
  (`research/2026-12-17-horsemen-trials.md`, trial 5; the counts are one agent's, not checked
  twice). The best-evidenced broken rule was ARC's principle 3, a log entry says what was not
  verified: 5 of 38 entries had no such line. The same trial found that the quote check of
  D-023, written the same day, was run by nothing.
- **Decision:**
  - `scripts/check.sh` fails when a log entry dated from 2026-12-17 on has no "Not verified"
    line, or an empty one (`scripts/check-log-entries.mjs`). The five older entries stay as they
    are; log entries are not rewritten. A session with nothing to verify writes that.
  - `scripts/check.sh` runs `scripts/check-quotes.mjs` on every research file with quoted
    evidence, on a machine that holds the source copies.
  - From now on, in this project: a rule found broken twice, that a script can check, gets a
    check, shown to fail on a past case. No table of rules and enforcers is kept.
- **Consequences:**
  - The check proves the line exists, not that it is true. The line can become boilerplate.
  - The source copies are not in git, so the quote check does not run in CI, and stops running
    here when `research/local/horsemen/` is deleted. The reports' quotes then rest on the last
    run that passed (2026-12-17).
  - This is a rule for this project. For ARC it would be one sentence, proposed only once a
    second project has such a case.
  - Not done: the other scriptable rules the trial listed. Each waits for its second breach.
- **Supersedes / Superseded by:** none. Builds on D-023.
