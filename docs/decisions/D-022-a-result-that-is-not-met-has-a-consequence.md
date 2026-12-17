# D-022 · 2026-12-17 · A proposal says in advance what happens if its mark is not met
- **Why:** all 26 proposals are "applied" and none was ever removed. P-007 missed both its marks
  on 2026-12-08, P-009 and P-011 one each, and nothing followed. The template asked for "Measured
  by" and for a Result, not for what a "not met" Result leads to, so ARC could only grow. The
  study of gstack's evals (`research/2026-12-17-horsemen-gstack-evals.md`, sections 1.8, 2 and 5)
  showed three cheap habits: the decision written before the look, a check that the rule was
  followed before judging it, and four fixed questions after a null. It also showed that a rule
  about removing things is easy to state and hard to keep: gstack's own record has one removal
  that met its rule.
- **Decision:** the proposal template gains two lines, **Exposure** and **If not met**. A Result
  line gives the exposure first, then the marks, then for each mark not met the four questions
  (did it run, did the sessions fit, were there enough, does the model already do it), then what
  follows. A proposal revised once and not met again is removed. Removal is itself a proposal,
  approved by the founder and published as a new version; the changelog lists it under
  "Removed". The text is in `docs/PROCESS.md`, "Changing ARC".
- **Consequences:**
  - P-007, P-009 and P-011 have marks not met and no "If not met" line. The founder decides each
    once, by hand: revise or remove. P-007 is the first.
  - Exposure needs counting. Where the session digests can show it (a file read at the start, a
    file written at the end), a script counts it; that script is not written yet. Until then the
    Result gives the count by hand or says exposure is unknown.
  - ARC's sessions are few and not paired, so "enough to see the effect" will often be answered
    "no". The Result then says "not shown", which is neither met nor not met, and names when to
    look again.
  - Proposals written before today are not rewritten; the two lines are added to one when its
    Result is next looked at.
- **Supersedes / Superseded by:** adds to D-002; changes nothing in it.
