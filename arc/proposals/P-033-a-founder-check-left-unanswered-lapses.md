# P-033 · 2026-12-18 · A founder check left unanswered lapses, and is never counted as passed
- **Status:** proposed
- **Observation:** `docs/STATUS.md`, "Waiting on the founder", and
  `research/2026-12-18-query-08-founder-review-limits.md`.
  - This repository lists 11 lines of founder checks. Six of them were first written between
    2026-11-15 and 2026-11-29 (`git log -S` on each), so they have waited three to five weeks.
  - The founder, 2026-12-18: "if they been waiting for that long I have probably ignore them".
    The list reads the same whether a check is pending or given up, and every session briefs it.
  - Outside: every account read names the person's review as the limit when agents run in
    parallel. One vendor reports that its users accept 93% of permission prompts. No source was
    found with a rule for a human check that goes unanswered; one design proposal for machine
    approvals resolves a missing answer to deny, never allow.
  - ARC has no line on it. Searched `arc/ARC.md` for "lapse", "expire" and "unanswered": nothing.
- **Change:** `arc/ARC.md`, Layer 1, the `PROCESS.md` template, "Building". Old:
  ```
  Founder feedback is worked in rounds ("Feedback round 1, 2, ..." in the log). A `**Founder:**`
  criterion is ticked only when the founder accepts it.
  ```
  New:
  ```
  Founder feedback is worked in rounds ("Feedback round 1, 2, ..." in the log). A `**Founder:**`
  criterion is ticked only when the founder accepts it. One still open after 14 days is asked
  about once in the briefing: check it, or let it lapse. Unanswered at the next session, it is
  marked "lapsed, not checked" with the date and leaves "Waiting on you"; it is never ticked,
  and the founder can reopen it. A check on money, sign-in, loss of data or publishing does
  not lapse.
  ```
- **Scope:** every project. The fault follows from one founder and many agents, not from this
  repository; the evidence is this repository's list and one remark.
- **Expected effect:** the waiting list holds what the founder still means to check, and the
  record says which work was never looked at.
- **Measured by:** in this repository, 30 days after the version that carries it: at most 5
  lines under "Waiting on the founder" (11 on 2026-12-18), and no lapsed criterion ticked.
  A before-and-after count: it shows a change, not its cause
  (`research/2026-12-18-query-03-single-case-methods.md`).
- **Exposure:** criteria marked "lapsed, not checked", counted in the roadmap.
- **If not met:** revise once (the 14 days, or the one reminder), then remove.
- **Reaches a project through:** its `PROCESS.md`.
- **Limits of the evidence:** one founder; the rule is the session's, built on sources that do
  not test it; not tried on headless sessions; no second reader on another model (D-023).
  Risk: a lapsed check on look or feel means that work is live without anyone having seen it.
