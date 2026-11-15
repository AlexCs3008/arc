---
name: review
description: Review this session with the ARC session reviewer and record the founder's marks. Use when the founder types /review or asks to review the session, as the last step of the end ritual.
---
# Review this session

The founder wants to read the review while the session is fresh and add their own marks. Keep
this short: it should take them about a minute.

1. Run from the project's root folder:

   ```
   node scripts/review-here.mjs ${CLAUDE_SESSION_ID}
   ```

   If the founder gave a session id after `/review`, use that id instead; it is an older
   session waiting for a mark.

2. Show the founder the output exactly as printed: the five scores with their evidence and the
   three answers. Do not summarize it, soften it or argue with it, even where it criticizes
   this session.

3. Ask the founder three things, together:
   - their own rating of the session, from 1 to 5;
   - whether the review is fair, partly fair or wrong;
   - a note, if they want to add one (optional).

4. Record their answer, with the note in their own words, unchanged:

   ```
   node scripts/mark-review.mjs <session id> <rating> <fair|partly|wrong> "<note>"
   ```

5. Commit the record in `docs/reviews/` together with the session's other docs.

If the reviewer run fails, say so with the error and do not write a record by hand.
