# P-028 · 2026-12-17 · Size limits are in the check command, and the inbox has one
- **Status:** applied in v0.4 (approved by the founder 2026-12-17)
- **Observation:** trial 7 of `research/2026-12-17-horsemen-trials.md`, and observation 1 of
  `research/2026-11-15-observations-for-arc.md`, which never became a proposal. The numbers
  below were counted again by the session on 2026-12-17 (line and byte counts only).
  - ARC gives its snapshot files limits in lines and no project is told to check them. This
    repository's check command does; RingoStar's hook and check do not.
  - In RingoStar, 4 of 8 `NOTES.md` files are over the limit of 60 lines: 95, 159, 195 and 330.
    On 2026-11-15 it was 6 of 6.
  - `INBOX.md` has no limit. ARC says its items are "one line each" and that the owner "clears
    them". The 8 inboxes hold 136 items, 6 to 43 each; 123 of the 136 are longer than 300
    characters. 6 of 8 inboxes are larger than 6,000 characters, the size of a full NOTES file;
    the largest is 29,816 characters in 44 lines, larger than its owner's NOTES.
  - Both files are read at the start of every session of their agent. A limit in lines does not
    see a file of few, long lines.
- **Change:** three places in `arc/ARC.md`.
  1. Layer 4, the inbox. Old:
     ```
       The owner reads it at start, moves accepted items into NOTES or the roadmap, and clears them.
     ```
     New:
     ```
       The owner reads it at start, moves accepted items into NOTES or the roadmap, and clears them.
       Under 6,000 characters: an item that needs more points to a file.
     ```
  2. "Keeping it small". Old:
     ```
     - Snapshot over its limit → move detail into a log entry, decision or research file.
     ```
     New:
     ```
     - The check command fails on a snapshot or an inbox over its limit.
     - Snapshot over its limit → move detail into a log entry, decision or research file.
     - Inbox over its limit → clear what was picked up; the item's detail goes to a file.
     ```
  3. First session checklist, Layer 0. Old:
     ```
     - [ ] Layer 0: git, ignores, stack setup, check command with the app path, lefthook, CI,
     ```
     New:
     ```
     - [ ] Layer 0: git, ignores, stack setup, check command with the app path and the size
           limits, lefthook, CI,
     ```
- **Scope:** every project. The inbox limit matters only to a project with role agents; the
  evidence is one project.
- **Expected effect:** the files a session reads first stay small because a commit fails when
  they are not, and an inbox is emptied instead of growing.
- **Measured by:** two weeks after RingoStar's check command carries the limits: `NOTES.md`
  over 60 lines in 0 of 8 (4 of 8 now); `INBOX.md` over 6,000 characters in at most 1 of 8
  (6 of 8 now). Counted with `wc`, numbers only.
- **Exposure:** RingoStar's check command contains the limits (yes or no, read from the file).
  Until it does, the marks are not shown.
- **If not met:** revise once (the number, or what is counted), then remove.
- **Reaches a project through:** its check command, the founder's step or a session there. In
  this repository: `scripts/check.sh` gains the inbox line; it has no team folder yet.
- **Not proposed here:**
  - A token count in the check command. Trial 7 measured ARC's own text at about 2% of a
    session's first context; a gate on tokens was dropped.
  - Bytes for the other limits. `STATUS.md` and `NOTES.md` keep their limits in lines.
  - The first pass to bring RingoStar's files under the limits. The check will fail there until
    someone does it; that is a session in that project.
