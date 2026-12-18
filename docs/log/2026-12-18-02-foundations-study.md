# 2026-12-18 · A Fable review of the repo; a study of code standards, process and a setup interview

- **Founder:** "Send a fable agent to review the repo" and ask what a top tier model would
  focus on. Then his notes: better starting code standards through a guided interview with a
  skip; thorough research on `PROCESS.md`; a base of knowledge per project ("helpers"); a
  second project starts soon. Then: no building yet, "spend some time thinking and
  researching", with simulations.
- **Done:**
  - One read-only agent on Fable reviewed the repo. Its report is in the session only: a
    second project first, a direct test of "briefed and narrow", a bad session for the
    reviewer, the gap between published text and what agents read, rules into checks.
  - `research/2026-12-18-foundations-first-pass.md`, with two working reports beside it
    (`...-foundations-standards.md`, `...-foundations-process.md`). Three Sonnet researchers
    (published evidence on instruction files; published process guidance; this repo's own
    record) and five Sonnet simulations of a draft 12-question interview with five founders.
  - Working files not in git: `research/local/foundations/`.
- **Judgment calls:**
  - The Fable agent ran on Fable because he named the model, against the standing note.
  - Written as a first pass with no second reader, though it may feed a proposal; D-023 asks
    for one on another model before that.
  - Committed without being asked.
  - An empty workflow was started by mistake; it ran no agent.
- **Verified:** the quote check on the three files (0 failed); `scripts/check.sh`; five
  numbers of the Fable review against the files.
- **Not verified:** the rest of the Fable review; the classes in the own-evidence report (one
  agent's); the papers behind the abstracts; the simulations are one model playing both sides.
  A memory of his remark on long-open founder items was not saved (the save failed).
- **Later the same session, Founder:** "Go ahead" (to writing the proposal for three lines),
  then "Send some agents to really test the effectivenes of this proposals".
  - **Done:** P-030, P-031 and P-032 proposed, one per line; their lines for the site's changes
    page in `site/lib/story.ts`, site content regenerated (not deployed). Then 45 headless
    Sonnet sessions on a made-up project, with and without each line:
    `research/2026-12-18-proposal-trials-p030-p032.md`, and a "Tried before approval" line in
    each proposal. P-030 and P-031 showed no difference; P-032's first sentence got stale docs
    corrected in 3 of 5 against 0 of 5; its second sentence did nothing.
  - **Judgment calls:** three proposals where I had said one; the site lines were written
    because the check requires them; headless sessions in place of subagents, which would have
    seen this repo's files and saved notes; 5.32 dollars spent without asking the amount.
  - **Verified:** `scripts/check.sh`; every run's final message read; two script counts
    corrected by reading.
  - **Not verified:** nobody else scored the runs; one model, five runs per arm.
- **Then, Founder:** "Let's keep P-032 but let us save it for when we have a few more proposal
  to add to v0.5 ... The others we drop."
  - **Done:** P-032 set to approved, waiting for v0.5; P-030 and P-031 set to rejected and
    kept. The site's lines for the three updated; nothing published or deployed.
  - **Not verified:** whether he wants P-032's second sentence cut; noted in the proposal.
- **Also asked:** a Fable agent "whose job is purely to think of 10s of queries" like two Y
  Combinator talks he found. **Done:** `research/2026-12-18-queries-worth-running.md`, 52
  queries in 8 themes, copied from the agent's report. **Not verified:** no query was run; the
  session did not read the two talks.
- **Then, Founder:** "Act on it" (to running the first eight queries).
  - **Done:** eight Sonnet agents, one per query; their reports
    `research/2026-12-18-query-01-...md` to `-08-...md` and a summary,
    `research/2026-12-18-first-eight-queries.md`.
  - **Verified:** the eight quote checks re-run (170 quotes, 0 failed); 14 figures looked up
    in the saved sources.
  - **Not verified:** the sources were not read in full by the session; no second reader.
- **Then, Founder:** "Start in any order you want and proceed" (to four things the session
  offered from the eight queries).
  - **Done:** P-033 proposed (a founder check left unanswered lapses), with its line for the
    site; `research/2026-12-18-setup-interview-draft.md`;
    `research/2026-12-18-second-project-measurement-plan.md`; scenario B of the proposal trial
    run again in four variants.
  - **Judgment calls:** the 14 days and the four kinds of check that never lapse in P-033 are
    the session's; so are the three measures in the plan.
  - **Not verified:** P-033 and the interview are not tried.
- **Close, Founder:** "stopping here, next session remind me of where we left off and what I
  have to review." **Done:** the four things to review are the first line of "Waiting on the
  founder" in `docs/STATUS.md`. Nothing pushed; the day's commits are local.
- **Next:** he decides P-033 and the three questions in the measurement plan; "Try the setup interview" when the second project starts.
