---
name: review-run
description: Review one agent run that this session started, with the ARC session reviewer, and record the founder's marks. Use when the founder types /review-run or asks to review an agent's run.
argument-hint: "[agent name or run id] [--model <name>]"
---
# Review one agent run

A run is an agent this session started; its work is saved under this session. Runs are reviewed
only when the founder asks, one at a time.

1. If the founder named no run, list them and ask which one, then stop until they answer:

   ```
   node /Users/alejandroalonso/projects/ARC/scripts/review-run.mjs ${CLAUDE_SESSION_ID}
   ```

2. Review the run they named (an agent's name, or a run id from the list when an agent ran
   more than once):

   ```
   node /Users/alejandroalonso/projects/ARC/scripts/review-run.mjs ${CLAUDE_SESSION_ID} <agent name or run id>
   ```

   If the founder named a model (`/review-run audio --model opus`), add `--model <name>` to
   the command. Without it the reviewer is Sonnet. When the run already has a record, a review
   with `--model` is saved beside it as a comparison: show it, and skip steps 4 and 5, since
   the record and its marks are unchanged.

3. Show the founder the output exactly as printed. Do not summarize it, soften it or argue
   with it.

4. Ask the founder three things, together: their own rating of the run, from 1 to 5; whether
   the review is fair, partly fair or wrong; a note, if they want to add one (optional).

5. Record their answer, with the note in their own words, unchanged. The record's file is the
   path printed after "Saved:":

   ```
   node /Users/alejandroalonso/projects/ARC/scripts/mark-review.mjs <record file> <rating> <fair|partly|wrong> "<note>"
   ```

6. Where the record went depends on the project:
   - In ARC: it is in `docs/reviews/`; commit it together with the session's other docs.
   - In any other project: it is in ARC's `evals/local/<project>/records/`, which is never
     committed. Nothing was written in this project's folder; do not commit anything for it.

If the reviewer run fails, say so with the error and do not write a record by hand.
