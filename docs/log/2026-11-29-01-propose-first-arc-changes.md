# 2026-11-29 · Propose the first changes for ARC: P-006 to P-012

- **Founder:** propose the first changes for ARC from observations 12, 18, 19, 20 and 21, with
  the evidence in `research/2026-11-28-new-reviews.md`. One proposal per change from P-006; 12,
  18 and 20 as one set on how the manager runs agents (what a run's task carries, how many long
  runs at once, which model each run uses, checking a run's work before passing it on); 19 and
  21 on their own. Facts about usage limits, subagent models and parallel runs checked against
  the documentation. RingoStar's text kept out. 22 left until the founder answers. Propose mode:
  no edit to `arc/ARC.md`; end ritual; commit, no push.
- **Done:**
  - `arc/proposals/P-006` to `P-012`, all `proposed`:
    P-006 the manager may start runs, and what a run is (12); P-007 what a run's task carries
    (20); P-008 one long run at a time, and a usage-limit stop is reported and resumed (18);
    P-009 the manager names each run's model, Sonnet by default (18); P-010 the manager checks
    a run's work before passing it on (the set's fourth topic; evidence from the delegation
    lines); P-011 the agent that builds a change drives it through the app (19); P-012 every
    new file has an owner (21).
  - Proposal numbers added to observations 12 and 18 to 21.
  - `site/content/` regenerated: proposals are on the publishing allowlist (D-012), so the new
    files are in the generated content and go public at the next deploy, on the founder's word.
  - `site/lib/story.ts`: the three plain lines (noticed, changed, result) for each of P-006 to
    P-012. The site's test asks for them on every proposal; "changed" starts with "Proposed:"
    and "result" says the founder has not decided.
  - `docs/STATUS.md` rewritten; phase A1 in `docs/ROADMAP.md` updated (first criterion in
    progress, the founder's choice recorded).
- **Method of the new counts** (numbers only; scripts kept in the session's scratch folder):
  - Runs: from the transcripts of e5bdba2b, 8933dc95 and a547898f and their runs' transcripts:
    each Agent call's agent name, background flag and task length; the model of every assistant
    message; output tokens per message id.
  - The usage window: every transcript under Claude Code's projects folder on this machine (all
    projects, sessions and runs) with assistant messages in the 5 hours before each limit
    message; output tokens summed with each message id counted once across files. One
    transcript, d35ef774, repeats a547898f's first minutes and is counted once.
  - Stop length: from the limit message to the first message that resumed a run.
  - Roster: RingoStar's git history. The 37 files at the top of its shared core library, each
    file's base name matched against the roster's rows; for the 20 not found, the date and the
    agent prefix of the commit that added it. The roster's own history: three commits, all on
    2026-10-20.
  - Documentation: code.claude.com/docs/en/sub-agents, /model-config, /costs, /statusline,
    /commands and the support article on Pro and Max plans, fetched by a Sonnet agent asked
    for quotes. Parts it could read only as a summary are not relied on (how resume works, the
    number of subagents that can run at once).
- **Verified:**
  - Each of the 11 old texts in the proposals is found exactly once in `arc/ARC.md`, and all 11
    edits apply in order to a copy (495 lines to 557), by script. Every edit also applies
    alone: the four set paragraphs are anchored on "### Charter recipe", not on P-006's text.
  - The site generator parses all seven (fields as expected) and its leak check passes; no
    proposal holds a home path or a name on the deny list.
  - The proposals hold numbers, session and record ids, agent names and dates from RingoStar;
    no file names, step names or quotes.
  - `scripts/check.sh` passes.
- **Not verified:**
  - How the plan's usage limit is measured; output tokens stand in for it, and claude.ai use in
    the same hours is not in the transcripts.
  - Whether a Sonnet run uses less of the plan limit than an Opus run (P-009 measures it).
  - Whether `model` in a charter also changes a session started with `claude --agent`.
  - The roster match is by file name; a file covered by a group word in a row would be counted
    as unlisted.
- **Judgment calls:**
  - Observation 12 became P-006, the base of the set: it rewrites the manager's paragraph and
    opens a "Running agents" section; the founder's four topics are P-007 to P-010.
  - P-008 says one long run at a time, two only when the founder asks after looking at
    `/usage`. The window counts show the limit is one budget across sessions, so this rule
    limits how much a stop cuts; fewer stops is left to P-009.
  - P-009 makes Sonnet the default for runs and names when Opus is worth it, in the words of
    the costs page.
  - P-012 lets an agent add its own new file to its own roster row, an exception to HR owning
    the roster; the alternative (HR at its next review) is in the proposal.
  - P-011 also edits the first session checklist, so new projects set up the app path in
    layer 0.
  - The site lines for proposals not yet decided were written rather than letting the test skip
    them; the page can show a proposal without lines, but the test, written when every proposal
    was applied, asks for them, and loosening a test to pass is not allowed. The lines are
    public copy at the next deploy; rewrite them if you want them to read differently.
  - `docs/STATUS.md`: "a new version reaches them with no further step" corrected. The text
    reaches RingoStar at once; a rule reaches its agents only through their charters, roster or
    process, and its manager charter says nothing about runs.
- **Next:** the founder approves or rejects each of P-006 to P-012; then "Publish ARC v0.2".
  For each approved one, the step outside this repo named in its "Reaches RingoStar through"
  line (mostly an HR review in RingoStar) is the founder's.
