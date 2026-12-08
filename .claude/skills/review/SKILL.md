---
name: review
description: Review this session with the ARC session reviewer and record the founder's marks. Use when the founder types /review or asks to review the session.
---
# Review this session

The founder wants to read the review while the session is fresh and add their own marks. Keep
this short: it should take them about a minute.

1. Run from the root folder of the project this session works in (ARC or any other project):

   ```
   node /Users/alejandroalonso/projects/ARC/scripts/review-here.mjs ${CLAUDE_SESSION_ID}
   ```

   If the founder gave a session id after `/review`, use that id instead; it is an older
   session waiting for a mark.

   If the founder named a model (`/review --model opus`), add `--model <name>` to the command.
   Without it the reviewer is Sonnet. When the session already has a record, a review with
   `--model` is saved beside it as a comparison: show it, and skip steps 3 and 4, since the
   record and its marks are unchanged.

2. Show the founder the output exactly as printed: the scores with their evidence and the
   three answers. Do not summarize it, soften it or argue with it, even where it criticizes
   this session.

3. Ask the founder three things, together:
   - their own rating of the session, from 1 to 5;
   - whether the review is fair, partly fair or wrong;
   - a note, if they want to add one (optional).

4. Record their answer, with the note in their own words, unchanged:

   ```
   node /Users/alejandroalonso/projects/ARC/scripts/mark-review.mjs <session id> <rating> <fair|partly|wrong> "<note>"
   ```

5. Where the record went depends on the project:
   - In ARC: it is in `docs/reviews/`; commit it together with the session's other docs.
   - In any other project: it is in ARC's `evals/local/<project>/records/`, which is never
     committed. Nothing was written in this project's folder; do not commit anything for it.

## When you are an agent run

If another session started you and gave you your task (the founder opened your run and typed
`/review` there), review this run, not the session that started you. In step 1 run this
instead, with your own agent name; if it answers that there are several runs of that agent, it
lists their ids: pick yours and run it again with the id.

```
node /Users/alejandroalonso/projects/ARC/scripts/review-run.mjs ${CLAUDE_SESSION_ID} <your agent name>
```

In step 4 use the path printed after "Saved:" in place of the session id. This path has not
been tried yet; if it fails, say so and tell the founder to type `/review-run` in the session
that started you.

If the reviewer run fails, say so with the error and do not write a record by hand.
