# D-025 · 2026-12-17 · Exposure is counted by a script where a transcript can show it
- **Why:** D-022 asks every Result to say first in how many sessions the rule was followed, and
  left the counting to a script "not written yet". It is written (roadmap E5): on RingoStar's
  saved sessions it reproduces both hand counts of `research/2026-12-08-measuring-arc-v02.md`
  (32 of 32 Agent calls with a model in the five reviewed manager sessions; 11 sessions and 59
  runs after the cut-off, chosen by date alone), and it showed that two rules of v0.3 went from
  0 and 3 of 91 calls before 2026-12-09 to 15 of 15 after.
- **Decision:**
  - A rule a transcript can show (a field on a call, a line in a task, a file read before the
    first edit, a file written, a command run) gets a rule file in `arc/exposure/`, and the
    proposal's Exposure line names it. `docs/PROCESS.md` says so in the proposal template (the
    founder asked for E5.3, which lists this change).
  - A Result quotes the script's line as printed, with the command that made it.
  - A rule that is a judgment (was the task complete, were the runs independent) says
    "exposure not counted" and why. Four of the seven rules of v0.2 are of this kind.
  - The line says what was observed and no more. A stand-in is labelled as one in its rule file.
- **Consequences:**
  - The script reads other projects' transcripts and prints counts and session ids only (D-003).
  - Transcripts are kept about 30 days, so a count is taken while they exist and its line is
    kept in the proposal.
  - Known weak points: a file written from the shell is recognised by a guess; a session that
    edits only from the shell is counted as one the rule did not apply to; a read before a
    compaction still counts.
- **Supersedes / Superseded by:** none. Builds on D-022.
