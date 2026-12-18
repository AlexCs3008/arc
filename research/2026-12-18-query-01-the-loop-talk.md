# q01 · Diana Hu / Tom Blomfield loop: sensor, policy, tools, quality gate, learning

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18 · Query: `Diana Hu YC talk AI native company loop sensor policy tool quality gate learning`
Written by a Sonnet agent, not reviewed.

## Answer
- The five-layer loop (sensor, policy, tool, quality gate, learning) is Blomfield's, not Diana's. He says it is "based a little bit off" her talk and that she talks about "this AI loop" too.
- Diana's own talk (found as a third-party transcript) gives only a general idea: a closed loop, with a queryable company, an intelligence layer and software factories (spec plus tests). It has no five layers.
- The loop is about running company functions without a human: the learning step edits tools, skills and code overnight, and the result is merged and deployed.
- ARC has the memory, the rules and the human review. It lacks a sensor that runs without the founder, a written policy of what an agent may do alone, and a learning step that acts without a human.

## What the sources say
- [O] Blomfield credits Diana's talk as a base, and Dorsey's tweets.
  > q01/blomfield.txt:1 | This is based a little bit off a talk Diana gave.
- [O] He lists the five layers. Sensor: outside-world inputs.
  > q01/blomfield.txt:1 | you start with like a sensor layer, which is like that's a fancy word, but really it might be like emails from your customers
  > q01/blomfield.txt:1 | support tickets, code changes, people cancelling their subscription, uh product telemetry.
- [O] Policy layer: what it may do, what needs a human, what is logged.
  > q01/blomfield.txt:1 | rules about what you can do, what it has to ask a human permission for, what it must log
- [O] Tool layer: deterministic APIs, which he ties to "skills and code".
  > q01/blomfield.txt:1 | It's basically deterministic APIs, things like query my database or look at my calendar.
- [O] Quality gate: evals, checks, filters, human review for high risk.
  > q01/blomfield.txt:1 | a quality gate, like that might be evals, deterministic checks, safety filters, human review for high risk stuff
- [O] Learning: failures feed back to the top, ideally with little human input.
  > q01/blomfield.txt:1 | picks up where it doesn't work, and loops back into the top again.
  > q01/blomfield.txt:1 | if you can run every single step of that without human intervention, without with minimal human intervention
- [O] Example 1 (YC internal agent): an agent with database tools; then a monitoring agent reads every query, finds failures and asks what would fix them.
  > q01/blomfield.txt:1 | Do we need different deterministic tools? Do we need to update the skills file? Do we need a different database view? Do we need a new index?
  > q01/blomfield.txt:1 | Let's write the code, put in a merge request of the YC code base, have an agent review it and merge it and deploy it.
- [O] Example 2: product funnel loop (analytics, A/B test, deploy winner). Example 3: support suggestions triaged by agents acting as product and technology chiefs.
  > q01/blomfield.txt:1 | putting in place an A-B test, running it for a week, picking the best version and deploying it.
  > q01/blomfield.txt:1 | an agent which is like your chief product officer and your chief technology officer who make kind of judgment calls
- [O] Example 4, a living document: 2,000 hours of recorded office hours regenerated the founder manual (150 pages), updated monthly, new advice kept or thrown away.
  > q01/blomfield.txt:21 | we've got about 2,000 hours of recorded office hours in the last three months, why don't we regenerate the user manual?
  > q01/blomfield.txt:23 | Every new piece of advice we give, it's compared with the existing user manual and either incorporated or thrown away.
- [O] Legibility: record everything; an unrecorded event does not exist for the AI; compress recordings before use.
  > q01/blomfield.txt:15 | if it is recorded, it happened to the AI. If it did not get recorded, it is it did not happen to your intelligence.
  > q01/blomfield.txt:19 | you cannot pump in a hundred thousand hours worth of recordings into a context window. So you have to diarize it.
- [O] Keep data and know-how; software is disposable.
  > q01/blomfield.txt:31 | I think the business context and skills are the valuable part. I think the software on top of it is ephemeral.
- [O] Blomfield is unsure anyone has done this fully.
  > q01/blomfield.txt:13 | I'm not sure anyone has a truly self-improving company in every function.
- [O] Humans sit at the edge: novel cases, ethics, high stakes. One named human owns each result.
  > q01/blomfield.txt:33 | novel situations, ethical considerations, high-stakes moments.
  > q01/blomfield.txt:11 | you need a named human, not a committee, not a group of people, just a single person.
- [O] Diana: every important process in a closed loop; the company must be queryable.
  > q01/diana.txt:75 | should be captured by an intelligent close loop.
  > q01/diana.txt:94 | To build these close loops, you will need to make your entire company queryable.
- [O] Diana: a closed loop self-regulates; an open loop has no feedback and loses information.
  > q01/diana.txt:92 | Close loops are extremely powerful for correctness and stability.
  > q01/diana.txt:88 | Open loops are inherently lossy.
- [O] Diana: every action should leave an artifact the central intelligence learns from.
  > q01/diana.txt:97 | Every important action should produce an artifact that the intelligence at the center of the
- [O] Diana: software factory. Humans write spec and tests; agents iterate until tests pass.
  > q01/diana.txt:130 | With software factories, humans write a spec and a set of tests that defines success.
- [O] Diana gives a sprint-planning example (agent reads tickets, Slack, feedback, calls) and reports a number about teams that do it.
  > q01/diana.txt:107 | I've seen teams that do this cut the engineering
  The author reports "cut the engineering sprint time in half" (captions garble the rest); hearsay about unnamed teams.

## What it would change in ARC, if anything
Mapping (D, from reading arc/ARC.md headings; not a line-by-line check):
- Foundation and checks (layer 0) = quality gate: deterministic checks, human review. ARC has this. Scope: every project.
- Constitution (layer 1: CLAUDE.md, PROCESS.md, standards) = mostly policy. It says how to work, and the proposal rule says who approves ARC changes. It does not say per action what an agent may do alone, what needs the founder, what must be logged. A short "autonomy and logging" table is the gap. Scope: every project, filled in per project.
- Product (layer 2) = the goal the loop steers toward. Nothing to add.
- Memory (layer 3: logs, decisions, research) = artifacts and legibility. ARC does this well. Missing: sources that are not written by agents (recordings, user feedback) and the regenerate-from-evidence habit (the manual example). Scope: some projects.
- Organization (layer 4: role agents) = tool and policy owners, plus the "named human owns it" rule (the founder). Matches.
- Rituals / hand loop (session review, observation, proposal, measured result) = the whole loop with a human at every step. Sensor: founder's marks in /review (a person, not a stream). Policy: proposal approval. Tool: edits to ARC text. Gate: pass mark on trial. Learning: approved proposal.
- Lacking, in order of fit: (1) a sensor that needs no founder: transcripts of sessions are read only when /review is run; a scheduled agent that reads them and lists failures is the closest to Blomfield's monitoring agent. (2) A learning step that drafts the fix (proposal draft) without being asked. (3) Policy written per action. (4) Auto-merge: ARC should NOT copy it for ARC.md; the founder is the gate and a stated limit.
- Honest scope note: Blomfield's loop assumes volume (every YC query, every night). ARC has one founder and about two projects; the sensor feeds a trickle. Value is probably in drafting proposals, not in autonomy.

## How good the evidence is
- Both are spoken talks, the Blomfield text from YC's own page data, Diana's from a third-party site. Both are auto captions; wording errors are possible.
- First-hand about YC's own tools, but no measures beyond "20 or 30 percent" and "5x revenue per employee" (author reports, no data shown). Promotional tone about speed; YC sells to AI startups. No failure cases shown.
- Blomfield's own text says it is "pretty conceptual and high-level".

## Not found
- A YC page for Diana's talk (search found the audio episode only). Any written definition of the five layers by Diana. Any measured result of the loop beyond anecdotes. The "Diana" in the captions is probably Diana Hu; the Blomfield transcript never gives a surname.

## Limits
Read in full: both transcripts. Search summaries (not saved) were used only to find sources. ARC side was mapped from headings and the first-pass summary, not read in full.
