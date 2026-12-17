# D-023 · 2026-12-17 · Research that feeds a proposal has checked quotes and a second reader
- **Why:** in the study of 2026-12-17 (R3), five reports written by one model passed a script
  that proves each quote stands where it is cited, and were then read by a second model that
  wrote its own notes before opening the report. The script made researchers fix about 55 real
  citation faults before handing in. The second readers raised 49 findings, all accepted, and
  found 3 of 3 planted errors that the script could not see. In three reports the main fault was
  a claim that ARC lacks something its text has; in one, the findings changed the main
  conclusions. Without the second reader, the observations for ARC would have rested on those
  faults (`research/2026-12-17-horsemen-observations-for-arc.md`, section 4).
- **Decision:** research written to feed a proposal follows `research/README.md`: sources
  snapshotted and read as data, a fixed form for observed claims, `scripts/check-quotes.mjs`
  passing, a blind second reader on another model, a resolve step with a "Disputed" section, and
  the session's own check of every `wrong` and every disputed item. Other research (a quick
  look, a first pass) keeps the four labels and says in its header that it was not reviewed.
- **Consequences:**
  - Such research costs about twice the agent time: in R3 the reviews took 34 minutes against 44
    for the research.
  - Not shown: whether researchers accept findings because they are right or because they defer
    (49 of 49 were accepted; 8 were checked against the files by the session). The method asks
    the session to check a sample and say how many.
  - The two readers are one maker's models. A reader from another maker would be a stronger
    check and is not available here.
  - A source that is itself agent instructions may be loaded by the harness as instructions
    when a file in it is read. Until that is checked against Claude Code's documentation, such
    files are renamed in the snapshot.
- **Supersedes / Superseded by:** none.
