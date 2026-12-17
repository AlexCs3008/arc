# P-027 · 2026-12-17 · ARC says what it is and what it is not
- **Status:** proposed
- **Observation:** observation 19 of `research/2026-12-17-horsemen-observations-for-arc.md`.
  - Matt Pocock's skills open with a criticism of frameworks that own the process: they "take
    away your control and make bugs in the process hard to resolve". The study judged that it
    hits ARC in part: ARC answers it on control (the founder sets where work stops and approves
    the rules) and on fixing its rules (proposals), and not on taking parts alone: layers 0 to 3
    are a set and the end of session is not optional
    (`research/2026-12-17-horsemen-pocock.md`, section 6).
  - The packs ARC was studied beside are sets of techniques loaded on demand (interviewing,
    test-first, code review, debugging). ARC holds none of these and names no place for them
    (the first pass of 2026-12-17, section 4). A reader who meets ARC next to them has no line
    in ARC's text that says it is a different kind of thing.
  - ARC's opening says how a project is organized. It does not say what ARC leaves out, what
    it costs, or that its text cannot make an agent follow it.
  - The founder, 2026-12-17: say plainly what ARC cannot do. "ARC is an agentic engineered
    harness for building and recording progress on any size project - not a set of toolkits
    for vibecoding."
- **Change:** in `arc/ARC.md`, the opening. Old:
  ```
  The idea: each project runs like a small organization. You are the founder. The project has a
  constitution (how we work), a product (what we build), a memory (what happened and what's true now)
  and a team of specialist agents, each owning one area. You pick who you work with when you open a
  session, and that session starts briefed and narrow.
  ```
  New:
  ```
  ARC is an engineered harness for agentic work: a fixed way to build a project with agents in
  checked steps and to keep a record of what was built, what was decided and what is true now.
  It is meant for a project of any size.

  The idea: each project runs like a small organization. You are the founder. The project has a
  constitution (how we work), a product (what we build), a memory (what happened and what's true now)
  and a team of specialist agents, each owning one area. You pick who you work with when you open a
  session, and that session starts briefed and narrow.

  What ARC is not:
  - **Not a toolkit of techniques.** ARC says how the work is organized and recorded, not how to
    debug, test, design or review code. Skills and tools for that are used inside it; ARC does
    not supply them.
  - **Not for vibe coding.** ARC assumes a founder who sets where the work stops, approves the
    rules and reads what was recorded. Used without that, it is paperwork.
  - **Not taken in parts.** Layers 0 to 3 and the rituals come as a set: the record is only
    worth keeping if every session keeps it. Layer 4, the team, is added when an area has
    enough work for an owner; a small project runs without it.
  - **Not enforcement.** ARC is text that agents read. Only what a project's check command
    tests is certain to hold; everything else is followed as well as the agent follows it.
  - **Not free.** Every session reads ARC's files before it works and writes its record after.
    A project too small to need a record does not need ARC.
  ```
- **Scope:** every project. It is ARC's description of itself.
- **Expected effect:** someone who reads the first screen of ARC, or the site's first page built
  from it, can tell what kind of thing it is, what it leaves to other tools, and what adopting
  it commits them to.
- **Measured by:** three questions put to a reader who has seen only the new opening (a fresh
  agent on Haiku, twice): does ARC include techniques such as test-first or code review; can a
  project adopt only its memory layer; what makes sure an agent follows ARC. 6 of 6 answers
  right. Now: not measured; the old opening answers none of the three.
- **Exposure:** does not apply. The passage describes ARC; it is not a rule an agent follows.
- **If not met:** revise the wording once and ask again. If still not met, the passage stays (it
  is true) and the Result says the opening does not carry it.
- **Not proposed here:**
  - A place for skills in ARC. The founder: only if it is beneficial. In gstack's own tests the
    model ignored skills that were merely installed
    (`research/2026-12-17-horsemen-gstack-evals.md`, section 3.1). Open until the trials of the
    same study say more.
  - "Any size" is the aim. ARC has run on two projects, both the founder's; the passage says
    "meant for", not "shown on".
  - The site's wording. It follows from ARC's text through the content generator once a
    version is published.
