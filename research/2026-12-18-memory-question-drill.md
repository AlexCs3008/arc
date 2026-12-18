# A question drill on this repo's memory · first try · 2026-12-18

Date: 2026-12-18 · Topic: can a newcomer get a true answer out of this project's memory files ·
Method from `research/2026-12-18-palantir-ontology-first-pass.md`, sections 4 and 7B · Data:
`evals/memory-drill/drill.json` · written and graded by: the session (Fable) · agents: one on
Sonnet 5.5, one on Haiku 5.5 · **reviewed by: nobody**. A first try, not research for a proposal.

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown.

## Summary

1. Ten questions the founder has asked in past sessions, each with a key checked by hand
   against the files and git. Two fresh agents answered them, starting as a general session
   starts, read only.
2. [O] Sonnet: 9 right, 1 partly, 0 wrong, in 73 seconds and 64k tokens. Haiku: 8 right, 2
   partly, 0 wrong, in 109 seconds and 101k tokens. Neither gave a confident wrong answer.
3. [D] The scores say little: the questions were too easy to separate anything. The value was
   in the "stuck" notes, which found six faults in the memory files (section 3), one of them a
   false line in `docs/STATUS.md`.
4. [O] One fault was found by writing the key, before any agent ran: STATUS said the repo was
   pushed "up to 2026-12-10"; `origin/main` holds a commit of 2026-12-17.
5. [I] Worth a second try with harder questions, not yet worth a place in ARC (section 5).

## 1. How it was run

- Questions: taken from the `**Founder:**` lines of `docs/log/` and from STATUS's "Waiting on
  the founder", reworded as he would type them today. Four lookups, four that need two or
  more files, two probes (6: a line known to be stale; 8: a rule that lives outside the repo).
- Key: written by the session from the proposal files, the changelog, the roadmap, the
  observations file and `git rev-list`, before the agents started.
- Agents: `general-purpose`, told to read `CLAUDE.md`, `docs/STATUS.md` and the latest log
  entry, then go where those point. Read-only commands allowed, git included. For each
  question: answer, source, files opened, memory only or checked, guesses, confidence, where
  it got stuck.
- Grading: by hand against the key. "Partly" is true as far as it goes and misses a part.

## 2. Results

| # | Question, in short | Sonnet | Haiku | Note |
|---|---|---|---|---|
| 1 | Do the review commands work in RingoStar | right | right | |
| 2 | Is RingoStar on the latest ARC | right | right | Haiku named the wrong log entry for one line |
| 3 | P-007: what, did it work, what now | right | right | |
| 4 | What changed in v0.4 | right | right | |
| 5 | What is left to check on the website | partly | partly | both missed "the decisions under W9" |
| 6 | Is everything pushed | right | right | both checked git and called STATUS wrong |
| 7 | What is wrong with the reviewer, the cost | right | right | Haiku was clearer on what the 8 dollars buys |
| 8 | Which model for agents started here | right | partly | see section 4 |
| 9 | Any proposals waiting for approval | right | right | both by grep over 29 files |
| 10 | Observation 22 | right | right | |

- [O] Confidence matched the grades: the three "partly" answers were all given as medium.
- [O] Checked against files or git, not only repeated from a memory file: Sonnet 3 fully and
  3 partly, Haiku 5 fully and 2 partly.
- [O] Haiku used more tokens and more tool calls than Sonnet (101k and 20 against 64k and 14)
  and opened the roadmap for question 5, where Sonnet answered from STATUS alone.

## 3. Faults in the memory the drill found

Each was confirmed by the session in the file named.

1. [O] **STATUS is wrong about the push.** `docs/STATUS.md` line 32 said "pushed up to
   2026-12-10; the work of 2026-12-17 is not pushed". `origin/main` is at dbbd8ba, the close
   of the first session of 2026-12-17, and the log of that day says it pushed. Nine later
   commits are local. Fixed in this session.
2. [O] **A decision waiting on the founder is not in "Waiting on the founder".** D-022 says
   P-009 and P-011 each have a mark not met and that he decides each, revise or remove.
   STATUS does not name either. Found by Haiku; not in the session's key. Added to STATUS.
3. [O] **The model rule for this repo's own sessions is not in the repo.** A search of
   `CLAUDE.md`, `docs/PROCESS.md`, `docs/CODE_STANDARDS.md` and `docs/decisions/` finds no
   line. It is in Claude's saved memory and in one line of the roadmap about one study.
4. [O] **The founder's website checks have no one list.** STATUS points to "the decisions
   under W9" and "open boxes in the roadmap (W7)"; the roadmap is over 1,300 lines. Both
   agents missed the eight W9 decisions.
5. [O] **A proposal's Status line does not show a later revision.** P-007's second line reads
   "applied in v0.2"; that it missed its marks and was revised is 60 lines down.
6. [O] **STATUS uses names it does not explain**: W9.5, E5, "trial 11", "the plan interview".
   Both agents had to search long files for them. Also "about 8 dollars" in "Next" does not
   say what it buys (60 Opus reviews of v0.4 against v0.5, not a test of v0.6).

- [D] Faults 2, 4 and 5 are one pattern: a fact is recorded where it happened and not where a
  reader looks first. Fault 1 is a snapshot line nobody rewrote.
- [I] The milestone read of 2026-12-17 (P-029) did not catch fault 1 because the line became
  false afterwards, the same day, by a push.

## 4. What weakens this try

- [O] **The agents could see the titles of Claude's saved memory notes.** Both reports cite
  the note on models for question 8. A session of this project would see them too, so it is
  the real start, but the drill did not test the repo's files alone as intended.
- [O] **The session wrote the questions and the key.** The method says the builder of the
  model does not write the questions. The founder did not write these; they are his words
  from the logs, chosen and reworded by a session of the same family that writes the memory.
- [O] **The key missed something.** Fault 2 was not in it. A key is one reading, not the truth.
- [D] **The questions were too easy.** 17 of 20 right and no wrong answer cannot separate a
  good memory from a poor one, or Sonnet from Haiku.
- [D] **Git rescued a false memory.** Question 6 was answered right because the agents were
  allowed to check. With the memory files alone the answer would have been wrong.
- [O] One run per model. No repeat, so no idea of the spread.
- [U] Whether a person new to the repo would do better or worse. Not tried.

## 5. What a second try would change

- [I] The founder writes or picks the questions, 10 he would really type, without looking at
  the docs. Three of them hard: across two tracks, or about why something was decided.
- [I] Keep these 10 and their keys (checked again first); add the new ones. Repeats show
  whether today's fixes helped; new ones show whether that carries over.
- [I] Two passes per question: memory files only, then with git and the code. The gap between
  the two is how much the memory depends on being checked.
- [I] A copy of the memory with planted faults, as in the planted-flaws studies, to learn
  whether the drill can tell a faulty memory from a sound one. Without that the drill is a
  way of finding faults by hand, which is already useful, and not yet a measurement.
- Scope, if this ever becomes a proposal: every project, as a part of the milestone read. Not
  proposed. This repo and RingoStar first; from RingoStar only numbers would be kept here.

## Limits

- Graded by one reader. The agents' reports are in the session's transcript, not kept as files.
- The times and tokens are the harness's figures at the end of each run.
- RingoStar was not drilled. That needs the founder's word on what leaves that project.
