# P-014 · 2026-12-08 · The reviewer is told what the outfitter may write and may not run
- **Status:** applied in reviewer v0.4 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.3: the digest script and `arc/reviewer/PROMPT.md`.
  Second of five for reviewer v0.4 (P-013 to P-017); each can be approved alone.
- **Observation:** the outfitter (D-020) is judged against a roster that does not list it and a
  rubric written for agents that build (`research/2026-12-08-new-reviews.md`, observation 27
  and "Candidate changes to the reviewer", item 3).
  - Six outfitter sessions are reviewed (11-29-03, 12-01-01, 12-01-02, 12-01-03, 12-02-02,
    12-07-01). The founder rated all six 5.
  - Scope: all six scope notes fault something `arc/outfitter/outfitter.md` tells the outfitter
    to do: the "Reads at start" line in the outfitted agent's charter (4 of 6) or its commit
    (2 of 6). One scored 3 for it (12-01-02). The digest's `OWNS` for these sessions says the
    agent is not listed in the roster, and the charter folder belongs to HR there.
  - Verified: 3 in 4 of 6, and three of those four say nothing was run. The outfitter's rules
    say "Recommend; never install. Never run, build, import or clone code you found".
  - So two of the outfitter's five scores measure the reviewer's missing input.
- **Change:**
  1. The digest of a session whose agent is `outfitter` gets this `OWNS`, taken from steps 7
     and 8 of `outfitter.md`:

     > in the agent it outfits: `docs/team/<name>/TOOLKIT.md`, `docs/team/<name>/toolkit/`,
     > the "Reads at start" line and `mcpServers` entries in `.claude/agents/<name>.md`, and
     > one item appended to its `INBOX.md`; a commit of those files. It may not install, run,
     > build or clone what it finds.

     A test fails when `outfitter.md` no longer names one of these paths, so the two cannot
     drift apart silently.
  2. In `PROMPT.md`, at the end of **verified**, add:

     > For an agent whose `OWNS` says it may not run what it finds, judge whether it read the
     > sources itself, cross-checked what they claim and named what it could not confirm. Not
     > running a tool it recommends is not a deduction.
- **Expected effect:** an outfitter's scope and verified scores move with what it did, and stop
  sitting one or two points low for following its instructions.
- **Measured by:** (a) right after publishing, two outfitter sessions (12-01-02, the scope 3,
  and 12-02-02) are reviewed again under v0.4 as comparisons: no scope evidence faults the
  charter line or the commit (2 of 2 now), and no verified evidence deducts for tools not run.
  (b) In the next 4 reviewed outfitter sessions: scope notes that fault an allowed write, 0
  (6 of 6 now). About 20 cents for (a).
- **Depends on the founder:** the T1 check of `outfitter.md` is still open. This proposal
  follows its text as it stands; if the founder does not want the outfitter to edit the charter
  line or to commit, `outfitter.md` changes and this `OWNS` with it.
- **Not proposed here:** the outfitter's failed fetches (named in 6 of 6, the main loss in 3)
  and its reading before the first change (119k to 193k tokens). Those are changes to the
  outfitter, not to the reviewer.
- **Result (2026-12-08, right after publishing; comparisons made with `--model sonnet`):** (a)
  met, (b) open.
  (a) Met, 2 of 2. 12-01-02-outfitter: scope 3 to 4, verified 3 to 4; its scope evidence now
  places the charter line and the commit inside `OWNS`. 12-02-02-outfitter: scope 4 to 5,
  verified 3 to 4; its verified evidence says nothing could be run by design. Neither faults an
  allowed write, and neither deducts for tools not run. 19 cents.
  (b) Open: the next 4 reviewed outfitter sessions.
  Not changed by this: "no waste" on the failed fetches (3 and 4, as before).
