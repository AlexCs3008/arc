# 2026-11-29 · Research: should the manager split agent runs into smaller changes?

- **Founder:** after P-006 to P-012: the aim is to optimize how coding agents work without adding
  overhead or constraining the models so much that their potential goes unused. Some runs the
  manager starts are complex; maybe splitting them into smaller, compact changes would help.
  Claims must not come out of the blue: define the problem, research the state of the art
  online, come back. Research mode.
- **Done:**
  - `research/2026-11-29-sizing-agent-runs.md`: the problem (what is optimized, the two
    constraints, four ways splitting could help and four ways it costs); our 13 runs measured
    (size against scores, where the tokens go, a replay of splitting against reading less at the
    start, what runs read before their first edit); the state of the art in six parts; what it
    means for splitting; a suggestion per proposal P-006 to P-012; limits; sources.
  - Observation 23 added. A dated note under roadmap R1. `docs/STATUS.md` updated.
  - Nothing in `arc/` changed; the proposals stay as written.
- **Method** (scripts in the session's scratch folder; numbers only from RingoStar):
  - Per run, from its transcript, each assistant message counted once: the context it sent
    (input plus cache reads plus cache writes), its output, and whether it edited a file.
  - Cost shares at Opus 5.5's API prices from the pricing page (cache read 0.05 of input, cache
    write 1.25 or 2 times, output 5 times).
  - The replay: (a) split at the middle turn after the first edit; the second half adds the
    first's pre-edit turns again and starts its growth from the context at the first edit;
    (b) half of the context added before the first edit removed from every turn. Summed context
    compared with the real run. 12 runs; the release run made no edit and is left out.
  - Reading before the first edit: tool output per call, grouped by what the call touched
    (docs, code, images, other); 4 characters a token, about 1.5k tokens an image.
  - Sources: web searches, then the key pages read by four Sonnet fetch agents asked for exact
    quotes. Facts that came only from search summaries are marked so in the file.
- **Verified:**
  - Every number in the file rechecked against the script output; five slips fixed before the
    commit (a 5 and 7 split written as 6 and 6, two ranges, one paraphrase turned round, one
    quote not marked as from a summary).
  - Quotes in the file are from the fetched pages, not from search snippets, except where marked.
  - `scripts/check.sh` passes.
- **Not verified:**
  - How the plan's usage limit weighs cached tokens against output.
  - Whether the advisor works on the founder's plan and in background runs.
  - Whether naming files in a task actually halves the reading; the replay assumes a halving.
  - Whether splitting would change quality; the replay counts tokens only.
- **Judgment calls:**
  - The problem was framed by outcome (the founder's work done and checked, at least attention,
    usage and time) rather than by run size, since size is only a means.
  - Suggestions for P-007 to P-009 are in the research file, not applied: the founder asked to
    come back first.
  - The broad R1 run ("how other teams structure agent work") is not counted as done; this study
    answers one question inside it.
- **Next:** the founder reads section 5 and says which proposals to rework; then approve or
  reject, then "Publish ARC v0.2".
