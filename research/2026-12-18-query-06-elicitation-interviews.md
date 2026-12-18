# q06: eliciting tacit knowledge and risk judgment by interview

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date 2026-12-18. Query: `cognitive task analysis "critical decision method" interview protocol eliciting expert knowledge`.
Written by a Sonnet agent, not reviewed.

## Answer

- The tested methods share one shape: ask for a concrete past (or imagined) incident, not for opinions about the future in general, then deepen with set probes. Abstract questions ("what are your risks?") are what they are built to avoid.
- Probe sets are fixed in advance; the interviewer's skill matters more than the list. I could not obtain the original CDM probe wording; the Knowledge Audit probes are partly confirmed (5 of 8).
- Pre-mortem is the one method with a risk focus: assume the plan failed, write why. It takes 20 to 30 minutes in a group.
- Evidence that these work is thin and mostly self-reported. For interview against questionnaire the one head-to-head found (2025, one firm) says interviews are most efficient per participant-time, surveys collect most items but redundant, and it recommends both.
- LLM interviewers: two 2025/2026 studies. Simulated stakeholders, up to 73.7 percent of requirements elicited; LLMs elicit under half of implicit ones and good questions come late. No study found of an LLM running CDM or a pre-mortem.

## What the sources say

- [O] CDM is a semistructured interview with set probes, usually about nonroutine incidents.
  > q06/cdm.txt:5 | utilizes cognitive probes in semistructured interviews to elicit information about how experts formulate their decisionmaking strategies.
  > q06/cdm.txt:10 | Typically, the focus will be on nonroutine, emergency, or extreme incidents.
- [O] Its steps: pick probes beforehand, get the account, build a timeline, split into four or five phases, probe each phase.
  > q06/cdm.txt:13 | The probes should be defined before the analysis is conducted
  > q06/cdm.txt:17 | the incident is divided into four or five phases.
- [O] The tool page lists its limits: it needs trained analysts and rests on verbal accounts.
  > q06/cdm.txt:30 | Much training, experience, and expertise is necessary to get the most out of the CDM technique.
  > q06/cdm.txt:32 | It is questionable how closely these accounts actually represent the cognitive process of the decisionmaker.
- [O] The same page says CDM "is normally not time consuming", giving no figure.
  > q06/cdm.txt:28 | Method is normally not time consuming to apply.
- [O] ACTA's Knowledge Audit has six basic and two optional probes in categories such as Big Picture and Job Smarts.
  > q06/acta_lessons.txt:407 | The original Knowledge Audit provides six basic and two optional probes
- [O] Probe wordings as paraphrased by those authors (not the original text):
  > q06/acta_lessons.txt:192 | Big picture: What is the big picture of the task?
  > q06/acta_lessons.txt:194 | Past and future: Have you been to situations in which you immediately knew what to do in the next moment?
  > q06/acta_lessons.txt:196 | Noticing: Have you been to situations in which something unexpected occurred?
  > q06/acta_lessons.txt:200 | Job smarts: Do you have tricks to accomplish the task more efficiently?
- [O] In that field use the Knowledge Audit interviews ran 45 to 60 minutes, per task subset, and the team dropped probes whose answers overlapped.
  > q06/acta_lessons.txt:186 | The interviews were 45 to 60 minutes long.
- [O] Contextual inquiry is about two hours one-on-one while watching the user work, and costly.
  > q06/ci_wiki.txt:6 | usually structured as an approximately two-hour, one-on-one interaction
  > q06/ci_wiki.txt:32 | Contextual inquiry is resource-intensive.
- [O] Laddering starts from a simple question and keeps asking "Why" about each answer.
  > q06/ladder.txt:8 | The technique begins with a simple question, and then another question is asked about that response.
- [O] Pre-mortem as Klein describes it: tell the team the plan has failed, two minutes writing why, round-robin, 20 to 30 minutes.
  > q06/premortem.txt:18 | can take as little as 20-30 minutes
  > q06/premortem.txt:19 | Next, you ask each team member to take two minutes to write down the reasons why the plan failed.
- [O] Klein names a mistake: asking "What can go wrong?" instead of declaring the failure certain.
  > q06/premortem.txt:28 | Asking the non-challenging question, “What can go wrong?” instead of using the crystal ball
- [O] Klein reports (a 2010 conference study, 178 students, hypothetical plan) the biggest drop in overconfidence for the pre-mortem versus plain critique or pros and cons.
  > q06/premortem.txt:27 | The students in the pre-mortem condition showed the greatest reduction in (over)confidence, compared to simple critiques, or generating pros and cons.
- [O] Interview against survey, one company, 18 interviews and 188 survey respondents: interviews most efficient, surveys most items but redundant, hybrid recommended.
  > q06/explain.txt:27 | interviews were the most efficient, capturing the highest number of distinct needs per participant per time spent. Surveys collected the most explanation needs overall but had high redundancy.
  > q06/explain.txt:27 | we recommend a hybrid approach combining surveys and interviews to balance efficiency and coverage.
- [O] Introducing a structuring taxonomy late gave more and more varied needs than at the start.
  > q06/explain.txt:27 | Delayed taxonomy introduction resulted in a greater number and diversity of needs
- [O] Direct questions bias answers: people say yes when no cost is attached ("why-not mentality").
  > q06/explain.txt:51 | users’ tendency to always answer affirmatively when asked whether they need an explanation, as they do not perceive any negative consequences.
- [O] LLMREI (GPT-4o chatbot, 33 simulated stakeholder interviews): mistakes similar to a human interviewer, up to 73.7 percent of requirements elicited; the authors report ~30 minutes per interview and a small sample.
  > q06/llmrei.txt:28 | makes a similar number of common mistakes during interviews as a human interviewer, while being able to elicit up to 73.7 % of all requirements
  > q06/llmrei.txt:226 | With only 33 interviews conducted, the small sample size limits statistical significance.
- [O] The shorter zero-shot prompt elicited more requirements; the longer guideline prompt made fewer errors.
  > q06/llmrei.txt:235 | using the short prompt which performed better at this task.
- [O] ReqElicitGym (seven LLMs, simulated users): LLMs elicit under half the implicit requirements, effective questions come late.
  > q06/reqgym.txt:38 | they elicit less than half of the users’ implicit requirements, and their effective elicitation questions often emerge in later turns of the dialogue.
- [I] From the above: the sources agree that tacit and risk knowledge comes out through concrete episodes and a failure frame, and that a fixed probe list is trimmed in use (ACTA team dropped overlapping probes). Rests on cdm.txt:13, acta_lessons.txt:407, premortem.txt:28.

## What it would change in ARC, if anything

[I] Scope: every project (the setup interview), but only the wording of the free-text questions.
- Replace abstract risk questions with episode and failure-frame questions (below). This matches the simulation finding that open free text carried the value.
- Keep the interview short: the shortest tested format is the pre-mortem (20 to 30 minutes, 2 minutes writing). The propose-then-ask shape in the first-pass section 5 is not contradicted by any source.
- Offer the pre-mortem on the agent's own written proposal ("assume this setup was a disaster in 6 months: why?"), which is the delayed-structure order that the 2025 study found better.
- Do not make "ask a question per rung" a rule: laddering appears here only as a one-line description, with no test.

## How good the evidence is

- Method descriptions (CDM page, Wikipedia, Klein's blog) are secondary or the author's own account. The AHRQ page is a tool catalogue, not a study. Klein's pre-mortem figure is one student study the author reports himself, from a conference paper I did not read. The widely repeated "30 percent more reasons" (prospective hindsight, 1989) came back in search results only as a secondary claim; I did not fetch it and do not rely on it.
- ACTA source is a 2021 field report (11 interviews, medical), first-hand, no comparison group.
- Interview against survey: one 2025 preprint, one company, one topic (explainability), counts of needs, not their quality; coded by one engineer.
- LLM interviewers: preprints (2025, 2026), simulated stakeholders in both, hence not real founders. ReqElicitGym's simulated user is validated at kappa 0.73 against real users by the authors.
- No marketing suspected, but nothing here is a randomized test of eliciting risk tolerance.

## Not found

- The original 1989 CDM paper and its probe table; the ACTA original. Fetches blocked or paywalled.
- Any questionnaire-against-interview study measuring requirement quality (only counts).
- Any LLM-run CDM, ACTA or pre-mortem; any evidence on how long a setup interview should be.
- Any test of laddering in software requirements.

## Limits

Eight small text conversions read by keyword and by section, not in full. Quotes come from converted web text, line numbers are those of the saved files. CDM probe wording is deliberately absent.

## Probe questions to lift for a setup interview

1. "Tell me about the last time something in a project like this went wrong. What happened, and what did it cost you?" (CDM: a real incident first, then deepening; cdm.txt:10,13)
2. "At what point did you first suspect it, and what made you notice?" (ACTA Noticing, acta_lessons.txt:196)
3. "Imagine it is six months from now and this setup was a disaster. Write down why." Give the agent's own proposal first. (Pre-mortem, premortem.txt:19,28)
4. "Is there anything where you would immediately know the right answer and an agent would not?" (ACTA Past and future, acta_lessons.txt:194; targets what only the founder can judge)
5. "What is the big picture: what is this project for, and what would make you stop trusting it?" (ACTA Big picture, acta_lessons.txt:192)
6. "What do you do by hand that an outsider would not guess matters?" (ACTA Job smarts, acta_lessons.txt:200)
7. "Which values or rules must never be wrong? Why does that one matter to you?" then "why?" once or twice more. (Laddering, ladder.txt:8)
8. "What would you want to see happen before an agent does X, rather than after?" asked of a list drawn from the repo, so the answer is not a bare yes. (Guard against the why-not bias, explain.txt:51)
9. "What is missing from my proposal that would hurt most?" asked last, after the proposal is shown. (Delayed structure, explain.txt:27)
