# Setup interview, draft 1 · 2026-12-18

Date: 2026-12-18 · Topic: the interview an agent runs when ARC is set up in a project · written
by the session (Fable) · **a draft to try by hand on the second project; not part of ARC; not
reviewed, not tried**.

Built on [D] `research/2026-12-18-foundations-first-pass.md`, sections 4 and 5 (five
simulations of an earlier draft), and `research/2026-12-18-query-06-elicitation-interviews.md`
(tested interview methods). Everything below is [I], the session's design.

## Shape

Propose first, ask second. About 15 minutes. The agent says so at the start, and that "skip"
at any point means "go with what you proposed".

1. **Read.** The brief, the repository if there is one, and its check results.
2. **Propose.** Write the constitution files as a draft. Show one list, "What I assumed":
   the tools chosen and why, what a mistake here seems to cost, what was left as text because
   nothing can check it.
3. **Ask the seven questions**, one at a time, in plain words, free text. Skip any the brief
   answered, and say which were skipped and what was taken as the answer.
4. **Write and show back.** Every answer lands in a named file and line; the founder sees where.
5. **After the third session**, ask the eighth.

## The questions

| # | Question | Lands in | From |
|---|---|---|---|
| 1 | Tell me about the last time something went wrong in a project like this. What happened, and what did it cost? | `SPEC.md`, risks; a rule with its reason in `PROCESS.md` | critical decision method |
| 2 | Imagine it is six months from now and this project went badly. Write down why, in two minutes. | the same; the top reason becomes a roadmap criterion or a check | pre-mortem |
| 3 | Which values or rules must never be wrong here (money, time, units, names, a definition someone else owns)? Why that one? | `CODE_STANDARDS.md`, each with a check where one can be scripted, else marked "text" | the simulations; laddering, asked once |
| 4 | Where would you know the right answer at once and an agent would not? | `**Founder:**` criteria; "what only you can judge" in `PROCESS.md` | knowledge audit |
| 5 | Here is what an agent can do in this project: <a list drawn from the repo: delete files, change the database, send messages, spend money, publish>. What must happen before each, not after? | `PROCESS.md`, "Never without the founder's word"; permissions | the simulations |
| 6 | Who decides that a result is right, and who else may approve? What may an agent see, and what must not leave this machine? | `CLAUDE.md`; `PROCESS.md` | limits found in the simulations |
| 7 | What is missing from my proposal that would hurt most? | wherever it fits; shown back | asked last, on purpose |
| 8 | (after the third session) What did an agent get wrong twice? | a rule with its reason, and a check where one can be scripted | the simulations |

## Rules for the agent asking

- No lettered options. An example answer is allowed; a menu is not.
- No jargon: say what happens, not the name of the practice.
- "I don't know" is an answer: write the proposal's assumption and mark it "assumed, not confirmed".
- Do not ask about tools, formatting or test style. Set them from the stack and show them.
- For code that already fails its own checks: record today's failures as the starting line and
  check only that the count does not rise.
- Never ask "what are your risks?". Questions 1 and 2 are how that is asked.

## What to record when it is tried

Minutes taken; questions skipped and why; how many answers changed a file; what the founder
said was missing (question 7); and, after three sessions, whether question 8 named something
the interview could have caught.

## Limits

Not tried. The earlier draft failed in ways only the simulations showed, and those used made-up
founders. The methods it borrows from were tested with trained interviewers and long
interviews, not with an agent in fifteen minutes.
