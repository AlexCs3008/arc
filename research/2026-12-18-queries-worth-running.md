# Queries worth running · 2026-12-18

Date: 2026-12-18 · Topic: search queries and research questions that could lead to resources
like two Y Combinator talks the founder found · written by: one agent on Fable, asked only to
think; copied here by the session · **reviewed by: nobody; no query has been run**.

This is a list of questions, not findings. Where the agent says what a source contains, that
is its expectation [I], not something read, except for the two talks below [O: read by the
agent through each page's transcript; the session did not read them].

## The two resources

- "How to Build a Self-Improving Company with AI", Tom Blomfield, YC, published 2026-05-21:
  https://www.ycombinator.com/library/Qf-how-to-build-a-self-improving-company-with-ai
- "How to Build an AI-Native Services Company", Charlie Warren, YC, published 2026-06-03:
  https://www.ycombinator.com/library/Rk-how-to-build-an-ai-native-services-company

The transcripts are automatic. Three names in the agent's notes are its guesses: "Diana"
(Diana Hu), "Gary" (Garry Tan), and the author of a blog post the first talk builds on.

What the agent took from them as touching ARC:

1. A loop of sensor, policy, tools, quality gate and learning: an agent reads every failed
   query overnight, works out what would have made it succeed, and ships the fix. ARC's
   reviewer and proposals are a hand-run form of this.
2. "If it did not get recorded, it did not happen to your intelligence": record, condense,
   leave breadcrumbs. This is the helpers idea.
3. A living manual: each new piece of advice is compared with the manual and merged or thrown
   away. A merge rule for memory that goes stale.
4. Context and skills are the asset; software is disposable.
5. A named human per outcome, and humans at the edge.
6. From the services talk: variance is the main problem; throughput and cycle time are
   product measures; "the pilot is the product".
7. The honesty check: are humans used because the work needs judgment, or to cover gaps?
8. The founder profile it describes (domain, models, operations) is a forward deployed engineer.

## The queries

Each line: the search string, then what it would change here.

### A. Loops that improve the harness itself
1. `agent that monitors failed agent queries and automatically fixes tools or skills file overnight` · the reviewer-to-proposal path.
2. `Diana Hu YC talk AI native company loop sensor policy tool quality gate learning` · a loop to lay over ARC's layers.
3. `automatically updating CLAUDE.md or AGENTS.md from session transcripts results after months` · "Changing the rules", saved memory.
4. `GEPA OR DSPy prompt optimization applied to coding agent system prompt production results` · the proposal trials method.
5. `"Automated Design of Agentic Systems" OR "Darwin Godel Machine" what transferred to practice` · how far ARC's self-change could be automated.
6. `agent proposes changes to its own instructions human approves, approval fatigue rubber stamping` · principle 5, "Waiting on the founder".
7. `"harness engineering" Codex agent-first codebase lessons` · layers 0 and 1.
8. `closed loop product experimentation agent runs A/B tests picks winner deploys, what went wrong` · what agents may ship unasked.

### B. Making a project legible at setup (helpers, interviews, knowledge base)
9. `Garry Tan skills markdown "never throw anything away" diarization context for agents` · helpers, layer 3.
10. `regenerating internal handbook from recorded meetings with LLM, merge new advice or discard, how we did it` · memory upkeep, a knowledge helper.
11. `cognitive task analysis "critical decision method" interview protocol eliciting expert knowledge` · the setup interview.
12. `LLM-conducted requirements elicitation interview versus questionnaire study` · questions against "propose, then ask".
13. `"assumption surfacing" OR "show assumptions" coding agent plan clarifying questions benchmark` · the planning section.
14. `Training Within Industry job instruction breakdown sheet key points reasons, why it worked` · the charter recipe.
15. `onboarding a coding agent to an unfamiliar codebase: generated architecture map versus reading code, measured` · the bet on context paid up front.
16. `domain glossary ubiquitous language file given to LLM agent accuracy data tasks` · the domain file.
17. `forward deployed engineer discovery first two weeks on site what to ask what to map` · helpers, the founder's practice.

### C. Keeping memory true
18. `stale documentation misleads LLM coding agent follows outdated instructions study` · P-032.
19. `"context rot" long context degradation measured report` · "Keeping it small".
20. `documentation tests "docs as tests" executable documentation keep README true CI` · the check command, STATUS.
21. `agent memory files consolidation pruning policy long-running project lessons` · agent memory, the milestone read.
22. `architecture decision records years later retrospective did anyone read them` · `docs/decisions/`.
23. `single source of truth generated status page from git and CI instead of hand-written status file` · STATUS.md.
24. `question answering test suite over internal documentation regression "knowledge base evals"` · the question drill.

### D. Measuring benefit, not compliance
25. `randomized controlled trial AI coding tools experienced developers slower METR follow-up` · the evaluation method.
26. `single-case experimental design n-of-1 methodology software process improvement` · every Result line, the second project.
27. `AGENTS.md OR CLAUDE.md effect on task success cost longitudinal multi-session study` · the core bet.
28. `"Who validates the validators" LLM judge criteria drift aligning with human grader` · reviewer v0.6.
29. `error analysis open coding axial coding LLM traces how to` · observations, reviewer categories.
30. `cycle time throughput variance metrics for AI agent work, operations view` · the candidate measurements.
31. `rework rate OR "human correction rate" metric AI generated code production` · an outcome measure.
32. `surgical safety checklist mandatory adoption no mortality reduction Ontario why` · how compliance is read.

### E. Written rules against code and tools
33. `LLM agent instruction adherence decay over long session system prompt rules forgotten measured` · what the trial of P-030 could not test.
34. `Claude Code hooks enforce rule instead of CLAUDE.md instruction lessons` · layer 0 (check against current docs).
35. `agent copies existing code pattern that violates written convention "in-context examples beat instructions"` · the 15 of 15 result.
36. `custom lint rules written for AI agents error messages as instructions` · standards as checks.
37. `minimal coding standards for AI agents what actually matters type checking tests formatter` · the basic set.
38. `adopting linter in legacy codebase baseline ratchet existing violations` · adopting ARC on existing code.

### F. Agents as an organization, and the single approver
39. `Jack Dorsey Block hierarchy intelligence company structure AI essay` · layer 4.
40. `"How we built our multi-agent research system" lessons delegation token cost` · the manager, delegation.
41. `"Don't build multi-agents" context sharing argument and responses` · principle 4, layer 4.
42. `how the Claude Code team uses Claude Code internally workflow` · the weight of the process.
43. `solo founder running many coding agents in parallel review bottleneck what I stopped reviewing` · a rule for founder checks that lapse.
44. `Gas Town OR "Ralph loop" agent orchestration months later honest retrospective` · a comparison for ARC.
45. `spec-driven development Spec Kit OR Kiro OR BMAD real project retrospective overhead` · lighter or heavier process.
46. `Oxide RFD process OR Rust RFC process retrospective what we would change` · `arc/proposals/`.

### G. Forward deployed engineering and AI-native operations
47. `Palantir forward deployed engineer Delta Echo roles what the job actually is, alumni account` · the founder's practice.
48. `AI native services company humans in the loop SOP variance how we run delivery` · "Done means", quality gates.
49. `forward deployed engineer AI startup first customer deployment post-mortem what failed` · the second project's setup.
50. `"pilot is the product" AI services cap pilots learn before standardizing` · when a rule becomes a template line.

### H. Against the project's beliefs
51. `"bitter lesson" agent scaffolding removed after model upgrade simpler harness performed better` · every layer.
52. `Klarna OR Duolingo AI-first reversal what went wrong quality` · what stays with the founder.

## The eight the agent would run first

2, 1, 26, 27, 35, 11, 51, 43. Its reasons, in short: 2 is the direct source of the first talk;
1 is what the reviewer could become; 26 gives a method for one founder and one project before
the second starts; 27 would settle the bet on context if such a study exists; 35 explains
today's one clean negative result; 11 gives a tested interview form before one is drafted; 51
shows what a better model makes unnecessary; 43 turns "long-waiting items are ignored" into a rule.

## Dropped by the agent

Memory products and retrieval stacks (vendor pages; ARC's memory is files by design); pricing
and fundraising for AI services (changes nothing here now); token leaderboards and "the end of
middle management" (opinion).
