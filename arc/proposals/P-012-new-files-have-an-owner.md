# P-012 · 2026-11-29 · Every new file has an owner: the agent whose step created it
- **Status:** applied in v0.2 (approved by the founder 2026-11-29)
- **Observation:** observation 21: new files in shared code have no owner
  (`research/2026-11-28-new-reviews.md`, section 3, "By agent"; the git counts made on
  2026-11-29, method in the log of that day).
  - 3 of 4 frontend run reviews lose the scope point over a file in the shared core library that
    the roster does not list (11-21-01-frontend, 11-21-03-frontend, 11-27-02-frontend). By git
    history, 2 of the 3 files were created by frontend's own runs (2026-11-21 and 2026-11-26) and
    1 by an audio run the same day as the review.
  - RingoStar's roster has not changed since it was written on 2026-10-20. Since then 20 of the 37
    files in the shared core library were created, and none of the 20 is named in it: 10 created
    by frontend, 6 by audio, 4 by content. (Matched by file name against the roster's rows.)
  - The roster names that library's files one by one, so every new file there falls outside it.
  - ARC's roster rule says who owns new test files and nothing about other new files. HR owns the
    roster, and nothing in ARC prompts an update when an agent adds a file.
  - Part of the lost points may be the reviewer reading the roster literally; the same study
    proposes, for reviewer v0.4, that an unlisted path is a question to report, not a deduction.
- **Change:** layer 4, `ROSTER.md`. Old:
  ```
  Ownership in the roster must not overlap. When the whole codebase is owned, list what no agent owns
  (the founder's constitution files, HR's charters and roster) and what every session shares
  (`STATUS.md`, `log/`, `decisions/`, `code-guide/`), and say that new test files belong to the owner
  of the code they test.
  ```
  New:
  ```
  Ownership in the roster must not overlap. When the whole codebase is owned, list what no agent owns
  (the founder's constitution files, HR's charters and roster) and what every session shares
  (`STATUS.md`, `log/`, `decisions/`, `code-guide/`), and say who owns new files: a new test file
  belongs to the owner of the code it tests, and any other new file to the agent whose step created
  it. Write ownership as folders or name patterns where the code allows (`Sources/Core/Billing*`),
  so a new file falls under a row by itself. Where it does not, the agent adds its new file to its
  own row in the same commit; that is the one change to the roster an agent makes without HR.
  ```
- **Expected effect:** the roster stays true as the code grows, without an HR session for every
  new file, and a file one agent created and another later changes has an owner to hand off to.
- **Measured by:** (a) in the next 8 reviewed runs, scope evidence that names a path the roster
  does not list: 0 (3 of 8 now). (b) In RingoStar's shared core library, files created after the
  rule reaches its roster that no row covers: 0, by the same name match and git history.
- **Reaches RingoStar through:** its roster, which HR owns: the rule, and the 20 files already
  unlisted, in one HR review. Both are the founder's step.
- **Alternative considered:** HR adds new files at its next review. RingoStar's roster has had
  no review in 40 days while 20 files were added, so the update would come long after the file.
- **Result (2026-12-08; set and cut-off as in P-006's Result; the rule reached RingoStar's
  roster in the same commit, 2026-11-29 12:35):** (a) met, (b) not met by one file.
  (a) Met: 0 of the first 8 reviewed runs after the cut-off have scope evidence that names a path
  the roster does not list (3 of 8 before); also 0 of all 14. Three reviews record a roster row
  the run added itself (12-07-04, 12-07-05, 12-07-08). Not only this rule: HR gave the roster
  name patterns the same day.
  (b) Not met: of 27 files created in the shared core library since the cut (66 files now, 39 at
  the cut), 26 fall under a row of today's roster and 1 does not (an engagement file of
  2026-12-03; its row says it adds its rule files, but this one was not added); the mark was 0.
  By creator: frontend 11, audio 10, engagement 4, content 1, storyteller 1. Of the 27, 20 were
  already covered by the roster as it stood at the cut; of the other 7, 4 got a row in the same
  commit, 2 were covered by an earlier roster edit and 1 never. All 39 older files are covered
  (20 of 37 were not on 2026-11-29).
  Limits: the match is by file name against the names and patterns in the roster's rows, in a
  script, not the earlier by-hand count, so the two are close but not equal; folders below the
  library's top level do not exist, so none was checked.
