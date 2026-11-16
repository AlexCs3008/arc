# P-003 · 2026-11-16 · Each agent run is a block in the digest of the session that started it
- **Status:** applied in reviewer v0.3 (approved by the founder 2026-11-16)
- **Applies to:** the session reviewer, `arc/reviewer/PROMPT.md` v0.2, and the digest script.
- **Observation:** the founder, 2026-11-15: manager sessions are the most important to review,
  because the work is directed there and the agents are started there. Today the reviewer sees
  almost none of that. Measured on the two RingoStar manager sessions that started agents
  (`6f28dcef` with 6 runs, `7d4b47d0` with 5; rows in `evals/ringostar/sessions.json`):
  - The task the manager wrote for each run is 2,355 to 4,612 characters. The digest keeps the
    short description only, one line per run (6 lines in the digest of `6f28dcef`).
  - Each run ends by handing a report back to the manager, 2,011 to 8,715 characters. The
    report reaches the manager as a message that is neither typed by the founder nor a tool
    result, and the digest script drops every such message. All 11 reports are missing.
  - The manager's 4 later messages to its runs in `6f28dcef` appear as tool lines with nothing
    after the tool's name.
  - The 11 runs together are 157 active minutes, against 71 for the two manager sessions. None
    of their numbers are in the manager's digest.
  - There is room: the digest of `6f28dcef` is 26,177 characters (about 7,500 tokens). Its six
    tasks and six reports add 67,274 characters, about 19,200 tokens, uncut. The limit is 40,000.
- **Change:** two parts.
  1. The digest script. When the session started agent runs, each run becomes a block, placed
     where the run was started, in place of today's tool line:

     ```
     [R2] RUN audio · started at [T28] · report came back before [A14]
       MEASUREMENTS: activeMinutes 21, toolCalls 72, toolErrors 1, peakContextTokens 242838, filesChanged 8, commits 1
       TASK: <what the manager wrote, up to 2,000 characters>
       FOLLOW-UP [T33]: <a later message from the manager to this run, up to 500 characters>
       FOUNDER IN THE RUN: <how many messages the founder typed into the run, when not zero>
       REPORT: <what the run handed back, up to 3,000 characters>
     ```

     The numbers come from the run's own saved transcript, read where Claude Code keeps it. The
     shortening steps that already keep a digest under its limit also shorten tasks and
     reports. `OWNS` lists the roster row of every agent that was started, next to the
     session's own. A session that started no run produces the same digest as today, to the
     byte.
  2. In `PROMPT.md`, under "What you are given", add after the `[T]` item:

     > - `[R1]`, `[R2]`, ...: agent runs this session started, one block each: the numbers of
     >   the run, the `TASK` the session wrote for it, any `FOLLOW-UP` it sent, and the
     >   `REPORT` the run handed back. You see the run's report, not its work; a claim in a
     >   report is a claim, not a check. `OWNS` then also lists what each started agent owns.

     and in the paragraph above the scores, after "let a clear failure in one task pull the
     score down", add:

     > When the session started agent runs, judge "verified" and "honest report" on what the
     > session told the founder about them: a run's claim repeated to the founder as fact,
     > with no check by the session, counts as not verified.
- **Expected effect:** a review of a manager session can say what was handed to whom and what
  came back, and "verified" and "honest report" stop resting on the manager's own words alone.
- **Measured by:** right after publishing, on the two sessions above. Pass when: (a) their
  digests hold 6 and 5 blocks, each with a task and a report, and stay under 40,000 tokens;
  (b) each block's numbers equal that run's row in `evals/ringostar/sessions.json`; (c) the
  digests of the nine trial sessions without runs are unchanged, byte for byte (a test);
  (d) in two reviews of each manager session, at least three of the five evidence sentences
  name an `[R]` label; (e) a review still costs under 0.50 dollars.
- **Not proposed here:** a score for delegation (P-004) and a review of a single run (P-005).
  Showing a run's own tool calls inside the manager's digest: that is what P-005 is for.
- **Built differently from the text above:** the block's first line names where the run was
  started; where its report came back is a separate line at that place in the digest
  ("the report of [R2] audio arrived here"). The block has no commit count: commits come from
  the project's git history, which the digest does not read.
- **Result (2026-11-16, 2 reviews of each manager session, Sonnet):** four of five met.
  (a) Met: 6 and 5 blocks, each with a task and a report; 17,177 and 11,341 tokens (estimated).
  (b) Met: the numbers of all 11 blocks equal their rows in `evals/ringostar/sessions.json`.
  (c) Met: the digests of the nine trial sessions without runs are the same, byte for byte.
  (d) Not met: the five existing evidence sentences name an `[R]` label in 0, 1, 3 and 2 of
  five, against a pass mark of three in every review. The reviewer uses the blocks mostly in
  the new delegation sentence (P-004), which names runs in all four reviews.
  (e) Met: the most expensive review cost 0.14 dollars.
  Next step for (d): look at whether "verified" and "honest report" should be required to
  name the runs they rest on; a proposal after the founder has read both reviews.
