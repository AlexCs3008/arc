# Palantir's Ontology · first pass · 2026-12-18

Date: 2026-12-18 · Topic: what Palantir's Ontology is, how it deals with messy data, and what
ARC or the founder's own work can use · Snapshot: `research/local/palantir-ontology/src`
(`MANIFEST.md` there), pages as served 2026-12-18, ARC working copy at eb38956 · written by:
the session (Fable) · **reviewed by: nobody**. A first pass under `research/README.md`, not
research written to feed a proposal.

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown. Quotes pass
`node scripts/check-quotes.mjs <this file> --root research/local/palantir-ontology/src`.

## Summary

1. The Ontology is a typed model of an organization that sits between raw data and everything
   that uses it. Its nouns are object types, properties and link types; its verbs are action
   types and functions; access rules cover both (section 1).
2. Palantir's answer to messy data is an order of work, not a tool: name the real-world things
   with the people who know the domain, design the model, and only then map columns into it.
   The model is the definition the data lacked (section 2).
3. The same pages are written for agents as much as for people: names, duplicates and
   descriptions are treated as context an agent must navigate. Agents propose changes through
   named actions; a person reviews; the freedom given to an agent grows with its record
   (section 3).
4. The page most useful to ARC is on validation. A structural review cannot show that a model
   is usable. They test it with business questions nobody has seen, answered without the
   builder's help and without purpose-built screens, first by people and then by agents, and
   they keep the questions as a growing test suite (section 4).
5. The critiques: a model of a whole organization is costly to keep current, and a stale one
   is wrong, not merely late; and the model lives in a closed product (section 5).
6. Everything Palantir says about results is its own claim. No source read here measures
   whether an ontology makes agents more accurate (section 5).
7. Three things look usable. A: a domain file for projects that start from someone else's
   data, optional and at project level. B: a question drill on a project's memory, as a new
   measurement for ARC's evaluation track. C: a short working checklist for a messy dataset,
   for the founder's own practice. Two more only confirm what ARC already does (section 7).
8. Nothing here is proposed. Each candidate has a scope line and a cheap trial.

## 1. What the Ontology is

- [O] Palantir says it represents decisions, not only data.
  > palantir-docs/why-ontology.txt:34 | The Ontology represents the decisions in an enterprise, not simply the data.
- [O] A decision is modelled as four parts: data, logic, action and security.
  > palantir-docs/why-ontology.txt:36 | Palantir models each operational decision as comprising four components:
- [O] The building blocks are object types, properties, link types and action types.
  > palantir-docs/core-concepts.txt:36 | An object type defines an entity or event in an organization.
  > palantir-docs/core-concepts.txt:38 | A link type defines the relationship between two object types.
  > palantir-docs/core-concepts.txt:39 | An action type defines how an object type can be modified.
- [O] The plain reading: an object type is a table, an object a row, a link a join.
  > palantir-docs/core-concepts.txt:40 | an object is an instance of an object type, just as a row is one entry in a dataset.
- [O] Nouns need verbs: the model also holds what may be done to the objects.
  > palantir-docs/ontology-system.txt:40 | semantics must be paired with kinetics.
- [O] An action is one transaction, named for an aim and not for the fields it edits.
  > palantir-docs/action-types-overview.txt:33 | An action is a single transaction that changes the properties of one or more objects, based on a user-defined logic.
  > palantir-docs/action-types-overview.txt:33 | thinking about overall objectives instead of specific property edits.
- [O] Each action type carries its own conditions for when it may be submitted.
  > palantir-docs/submission-criteria.txt:33 | the conditions that determine whether an action can be submitted.
- [O] Interfaces describe a shape several object types share, so one workflow serves all.
  > palantir-docs/interfaces-overview.txt:33 | Interfaces allow for consistent modeling of and interaction with object types that share a common shape.
- [O] Palantir rejects the label "semantic layer" for it.
  > palantir-docs/ontology-system.txt:53 | cannot be accomplished with a thin semantic layer or a monolithic design.
- [D] The split into "semantic, kinetic and dynamic layers" found in many explainers is not
  in the pages read here; Palantir's own pages say semantic elements and kinetic elements
  (`ontology-overview.txt:33`) and a Language, an Engine and a Toolchain
  (`ontology-system.txt:54`).

## 2. Messy data: what they tell their own builders to do

The founder's starting point: the first problem of a forward deployed engineer is data that
nobody has defined. These pages are Palantir's written answer.

### The order of work

- [O] Model the domain first, then map the data into it.
  > palantir-docs/best-practices.txt:96 | Understand the domain, then design the object model, then map source data into that model.
- [O] Mapping columns one to one is named as the mistake.
  > palantir-docs/best-practices.txt:64 | resist the urge to map columns 1:1 to properties and consider the work complete.
- [O] The things are named with the people who know the domain, before any schema is opened.
  > palantir-docs/best-practices.txt:93 | Work with domain stakeholders to define what concepts matter.
- [O] The four design principles are ranked, and the first is this one.
  > palantir-docs/best-practices.txt:54 | They are presented in priority order.
  > palantir-docs/best-practices.txt:62 | The Ontology models the real world, not the source data.

### What a messy source usually hides

- [O] One row often holds several things.
  > palantir-docs/best-practices.txt:93 | A single dataset often describes multiple entities.
- [O] A thing and a measurement of it are different types.
  > palantir-docs/best-practices.txt:94 | the entity and the observation are likely different object types.
- [O] The same thing held in three systems is one type, merged upstream.
  > palantir-docs/anti-patterns.txt:62 | Create a single object type representing the real-world entity and use data pipelines to merge information from multiple source systems into a unified backing dataset.
- [O] A type whose fields change meaning by a category field is several things in one.
  > palantir-docs/anti-patterns.txt:158 | Property meanings change based on another property's value (such as type or category)
- [O] Columns are kept only when someone needs them.
  > palantir-docs/anti-patterns.txt:98 | Only include columns that have clear business meaning and will be useful for workflows.
- [O] Each fact is stored once; counts and copies are computed, not maintained.
  > palantir-docs/structural-guidance.txt:71 | Store each fact in one place, on the object where it semantically belongs.
- [O] A shared key is not a relationship.
  > palantir-docs/structural-guidance.txt:192 | Avoid links that exist only because two datasets share a foreign key.
- [O] History is not modelled as copies of the thing.
  > palantir-docs/anti-patterns.txt:329 | Use a single object per entity with properties for current state.

### Names

- [O] Names are in the business's words, not the source system's.
  > palantir-docs/best-practices.txt:68 | Names come from source system conventions (dtLastInspMod) rather than business language (lastInspectionDate)
- [O] Ambiguous words are qualified.
  > palantir-docs/structural-guidance.txt:218 | Use monetaryValue, quantityOnHand, and riskScore. Do not use value, quantity, and score.
- [O] Names are the part that is hardest to fix later.
  > palantir-docs/structural-guidance.txt:198 | they are far harder to correct once the Ontology is in use.

### Where they allow shortcuts

- [O] A used, imperfect model beats a perfect one still being designed.
  > palantir-docs/best-practices.txt:221 | A slightly imperfect Ontology that is in use and generating value is better than a theoretically perfect one that is still being designed.
- [O] Three things are not to be cut: names, meaning and access.
  > palantir-docs/best-practices.txt:222 | Naming quality, semantic clarity, and security design are hard to fix later.
- [O] A shortcut is said out loud, with what it costs and when.
  > palantir-docs/best-practices.txt:220 | When recommending a shortcut, explain what is being traded away and when it might matter.

## 3. What the model does for agents

- [O] Names are written for agents as well as people.
  > palantir-docs/structural-guidance.txt:197 | Optimize for human readability and agent navigability.
- [O] Duplicates are named as a context problem for agents, not only upkeep.
  > palantir-docs/best-practices.txt:100 | a maintenance burden and a context-management problem, for both humans and AI agents that need to reason about the Ontology.
- [O] Decisions go through actions; mechanical transformation goes through pipelines.
  > palantir-docs/best-practices.txt:46 | Use action types for human or agentic decisions and pipelines for automated transformations.
- [O] Actions are cut along business operations, not along fields.
  > palantir-docs/anti-patterns.txt:282 | Design action types around business operations, not database updates.
- [O] By default an agent stages a change and a person reviews it.
  > palantir-docs/why-ontology.txt:81 | can only be staged by the AI, before being handed off to a human for final review.
- [O] The freedom given to an agent is widened or narrowed with its record.
  > palantir-docs/why-ontology.txt:81 | the latitude given to AI can be expanded or contracted
  > palantir-docs/why-ontology.txt:73 | can be treated like a new team member that is gradually granted a wider purview
- [O] A tool can be used only by an agent that may read what the tool touches.
  > palantir-docs/why-ontology.txt:61 | any tool invocations are dependent on access to the underlying objects, properties, and links in the Ontology.
- [O] Each decision is recorded with the data version and the application it was made in.
  > palantir-docs/why-ontology.txt:45 | when a given decision was made, atop which version of enterprise data, and through which application

## 4. How they test a model: the drill

- [O] A structural review is said to be necessary and not enough.
  > palantir-docs/design-validation.txt:33 | It cannot confirm that anyone can use it.
- [O] The test is unseen business questions, from a count to a multi-step investigation.
  > palantir-docs/design-validation.txt:34 | Teams receive business questions they have not seen before, ranging from simple counts to multi-step investigations.
- [O] Purpose-built screens are excluded, because they hide a weak model.
  > palantir-docs/design-validation.txt:64 | Purpose-built applications can compensate for weak Ontology design
- [O] The builder cannot be the tester.
  > palantir-docs/design-validation.txt:47 | The context that makes the path obvious comes from the builder, not the Ontology.
- [O] Questions come from what the organization really asks, not from reading the model.
  > palantir-docs/design-validation.txt:49 | they will validate the coverage they already know they have.
- [O] A question the model cannot answer stays in the set.
  > palantir-docs/design-validation.txt:61 | Treat the failure itself as a result
- [O] What is recorded: right or wrong, time, where the person hesitated, what they tried.
  > palantir-docs/design-validation.txt:70 | Record where the participant hesitates, which terms they search, which object types and links they try, and whether they need assistance.
- [O] The same questions are then given to an agent, without the path people took.
  > palantir-docs/design-validation.txt:85 | do not provide the path that the human participants take.
- [O] People succeed and the agent fails: the knowledge was in heads, not in the model.
  > palantir-docs/design-validation.txt:90 | business logic or domain knowledge that participants supplied from experience but that the Ontology does not make explicit
- [O] One failure is an edge case; repeated confusion at one place is a design fault.
  > palantir-docs/design-validation.txt:82 | repeated confusion around the same object type or relationship as evidence of a systemic design problem.
- [O] Some questions are repeated and new ones added, to see if a fix generalizes.
  > palantir-docs/design-validation.txt:163 | Repeat some questions to measure improvement, then introduce unseen questions to determine whether that improvement generalizes.
- [O] Over time the questions are the test suite.
  > palantir-docs/design-validation.txt:164 | Over time, the question set becomes an evaluation suite for the Ontology.

## 5. Critiques, and what nobody measured

- [O] Donald Farmer, an analyst: a model of a whole business is costly to build and keep.
  > other/creativedifferences-ontologies.txt:13 | is extremely complex and demanding.
- [O] His sharper point: a model that has fallen behind is wrong, and was abandoned.
  > other/creativedifferences-ontologies.txt:27 | an incomplete ontology is not just lagging behind; it's wrong.
- [O] And the cure he saw, registering every change first, turned the model into the master.
  > other/creativedifferences-ontologies.txt:31 | The ontology was running the business
- [O] HASH argues the model is locked inside a closed product. HASH sells an alternative.
  > other/hash-problem-with-palantir.txt:39 | Data exists within Palantir in a proprietary shape and format.
  > other/hash-problem-with-palantir.txt:122 | HASH is today effectively an open-source alternative to Palantir Foundry.
- [I] Palantir's own pages concede the first critique in a quieter voice: design is
  "iterative" (`anti-patterns.txt:400`) and "A single design cycle will not produce a finished
  Ontology" (`design-validation.txt:162`).
- [U] Whether an ontology makes agents more accurate than plain retrieval over the same data.
  The pages read assert it (`why-ontology.txt:77`) and give no number; the two secondary
  articles the search returned on this were promotional and were not snapshotted.
- [U] How a forward deployed engineer actually spends the first weeks. The one first-hand
  account looked for (Nabeel Qureshi, "Reflections on Palantir") could not be fetched.

## 6. What ARC already has that answers the same needs

- [O] ARC is text, with no engine behind it.
  > arc/ARC.md:7 | ARC is text that agents read, not enforcement
- [O] ARC already stages and stops: the founder sets how far an agent goes.
  > arc/ARC.md:26 | Agents build what the prompt names and stop there
- [O] ARC already has a structural review of its memory, at milestones.
  > arc/ARC.md:545 | against the code, the decisions and each other,
- [O] ARC's memory describes the code's design, not the meaning of the project's data.
  > arc/ARC.md:266 | Current design, module boundaries, contracts.
- [D] ARC has no file for the things a project's data is about. Searched `arc/ARC.md` for
  "glossary", "vocabular", "ubiquitous" and "domain": no line.
- [O] A glossary for this repo was trialled on 2026-12-17 and dropped, for lack of a cost.
  > arc/2026-12-17-horsemen-trials.md:116 | Cases where a misread word cost work: 0
  > arc/2026-12-17-horsemen-trials.md:119 | no glossary file. The wobble is real and nobody has paid for it yet.
- [D] ARC's modes table (`arc/ARC.md:177-183`) is a short list of action types in Palantir's
  sense: named operations, each with what it may produce. Charters' "Owns" and "Off-limits"
  are the access rules. The check command is the only submission criterion that is enforced.

## 7. What we could use

Each item says what it is, its scope, why it is not already covered, and the cheapest trial.

### A · A domain file, for projects that start from someone else's data

- [D] What: one snapshot file (`docs/DOMAIN.md`), written before any column is mapped. Per
  thing: a singular name the client would recognise, one sentence on what it is, what makes
  two records the same thing, which sources hold it, the fields kept and why, its links
  written as the question each answers, and the operations that change it. Plus a list of
  open questions for the client. Rests on section 2.
- [I] Why yesterday's "no glossary" does not settle it: that trial looked for the cost of
  loose words in a repo with no outside data, and found none. Section 2 is about the other
  case, where the words are the client's and the data disagrees with itself.
- [I] The critique in section 5 applies in full: the file is worth having only if it is a
  snapshot with a size limit that the milestone read checks against the data. Otherwise it
  becomes the stale model Farmer describes.
- Scope: some projects (those that ingest data the founder did not create), left to each
  project, in the way `PRODUCT_AREAS.md` is optional (`arc/ARC.md:255`). Not a rule for all.
- [U] Whether it saves work. No ARC project has had this problem yet.
- Trial: the next project with a real outside dataset, or a practice dataset; write the file
  first, then count how many mapping decisions it settled and how many it got wrong.

### B · A question drill on a project's memory

- [D] What: section 4, pointed at ARC's memory instead of an ontology. A set of questions the
  founder really asks about a project; a fresh agent that has only the files a session reads
  at start, and may open what they point to; recorded per question: right or wrong, tokens
  and minutes, files opened, where it guessed. The questions are kept and grow.
- [D] Why it is not already covered: the milestone read (section 6) is the structural review.
  The reviewer scores a session after the fact. Neither asks whether a newcomer can get a
  true answer out of the memory, which is what principle 1 and the start ritual bet on.
- [I] Three rules from section 4 carry over unchanged: the session that wrote the memory does
  not write the questions; a question the memory cannot answer stays in the set; repeat some
  questions and add unseen ones after each fix.
- [I] Question sources that fit their "operating rhythm" rule: the `**Founder:**` lines of
  log entries and the notes in `docs/reviews/`, not a reading of the docs.
- Scope: a measurement, so it belongs to this repo's evaluation track first. If it earns a
  place in ARC it would be for every project, as part of the milestone read.
- [U] Whether the answers separate a good memory from a poor one. The planted-flaws studies
  suggest a way to find out: run the drill on a memory with planted faults.
- Trial: 10 questions on this repo and 10 on RingoStar (numbers only leave that project),
  one sonnet agent each, one afternoon.

### C · A working checklist for a messy dataset (the founder's own practice, not ARC)

[D] From section 2, in the order the pages give:

1. Before opening the data: which decisions will this data serve, and who makes them?
2. With someone who knows the domain: list the things, in their words, as singular nouns.
3. For each thing: what makes two records the same one? Which systems hold it?
4. For each source row: how many things is it about? Is it a thing or a measurement of one?
5. For each column: who needs it? If nobody, leave it out. If its meaning depends on another
   column, it is two things.
6. For each pair of things: what question does the link answer? A shared key is not enough.
7. Rename into business words; qualify "value", "status", "date", "type".
8. Write down every shortcut with what it costs and when it will matter.
9. Test with questions nobody has seen, answered by someone who did not build it.

### Confirmed, no change suggested

- [D] Stage first, widen with the record (section 3) is principle 6 plus the review record.
  ARC has no step that widens an agent's freedom on evidence; the reviews could feed one, but
  nothing observed asks for it.
- [D] "Actions are business operations, not field edits" matches how ARC's modes and roadmap
  steps are named. Nothing to change.

## Limits

- Read in full: why-ontology, ontology-system, core-concepts, ontology-overview, aip-architecture,
  best-practices, structural-guidance, design-validation, the overviews of object types, link
  types, action types, functions and interfaces, and the Farmer article.
- Sampled: anti-patterns (headings and the first lines under each), submission-criteria (first
  20 lines), the HASH article (lines matching ontology, lock, proprietary, open).
- Fetched and not opened: `foundry-platform-summary-llm`.
- Not fetched: the Qureshi essay (429) and the Constellation article (403).
- Every source on the Ontology's merits is Palantir's documentation: a vendor describing its
  own product. One critic is a competitor. No hands-on use of Foundry, and no measurement.
- The pages were converted from HTML by a small script; tables lost their cell borders, so a
  quote from a table row may run two cells together.
- Section 7 is the session's reading. No second reader, no trial run.
