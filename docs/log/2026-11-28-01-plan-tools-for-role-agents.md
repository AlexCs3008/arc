# 2026-11-28 · Commit the 2026-11-21 work; plan Track T, the outfitter

- **Founder:** "Commit those changes and push", then "I want to add a premium context agent who
  works kind of like the HR agent, is universal to every project ... I need your help polishing
  this idea and planning the implementation of it. Second, I'd want to look at the new data".
- **Done:**
  - The 2026-11-21 work committed through the hook and pushed (`6e7d436`).
  - Track T in `docs/ROADMAP.md`: the idea sharpened, phases T1 to T4 with criteria, and
    "Decisions for your review (T)". Status updated with the plan and the new review data.
- **Verified:**
  - Facts about agent files checked against code.claude.com/docs/en/sub-agents (2026-11-28) and
    written into the plan; the two the page does not state are T1's first criterion.
  - 11 records in `evals/local/ringostar/records/`: 3 sessions marked, 8 runs unmarked (counted
    from the files, numbers only).
  - `scripts/check.sh` passes (pre-commit hook).
- **Not done:** the analysis of the new reviews; the founder put it after the plan.
- **Judgment calls:**
  - The agent is called "outfitter" in the plan; the founder's name for it is the alternative.
  - Not committed: `arc/BACKGROUND_SESSIONS.md` (written 2026-11-26 by a session with no log
    entry) and `docs/FOUNDER_NOTES.md` (the founder's own notes).
- **Next:** the founder answers the Track T decisions; then "Implement T1" or "Analyze the new
  reviews".
