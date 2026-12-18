# 2026-12-18 · Research: Palantir's Ontology, a first pass

- **Founder:** look into Palantir's Ontology. The first problem a forward deployed engineer
  meets is messy data nobody has defined; see what we can use. No expectations.
- **Done:**
  - `research/2026-12-18-palantir-ontology-first-pass.md`: what the Ontology is, what
    Palantir tells its builders to do with messy data, what it does for agents, how they test
    a model, the critiques, and three things we could use (a domain file for projects that
    start from outside data; a question drill on a project's memory; a working checklist).
    Nothing proposed.
  - Sources copied to `research/local/palantir-ontology/src` (16 Palantir documentation
    pages, two critiques), with a manifest.
  - `scripts/check.sh`: the quote check takes a report's source folder from its header line
    `Snapshot: research/local/<study>/src`, and skips a report whose folder is not on the
    machine. Before, every report was checked against the horsemen copies.
- **Judgment calls:**
  - The change to `scripts/check.sh` was not asked for. Without it the new report failed the
    check command, and the other ways out were to drop the quotes or to mix two studies'
    sources in one folder.
  - Written as a first pass (no second reader), since nothing is being proposed yet.
  - Committed without being asked, under "commit each checked change".
- **Verified:** `node scripts/check-quotes.mjs` on the report: 56 claims, 63 quotes, 0 failed;
  `scripts/check.sh` ok.
- **Not verified:** nobody reviewed the report; section 7 is the session's own reading.
  Palantir's claims are its own, unmeasured. Two sources could not be fetched (a first-hand
  account of forward deployed work, one critique); one fetched page was not opened; the
  anti-patterns page and one critique were sampled. No hands-on use of Foundry.
- **Later the same session, Founder:** "Try the question drill on this repo".
  - **Done:** ten questions from his own asking in the logs, a key checked by hand, two fresh
    read-only agents (Sonnet, Haiku). `research/2026-12-18-memory-question-drill.md`,
    `evals/memory-drill/drill.json` with a schema. Sonnet 9 right and 1 partly, Haiku 8 and 2,
    none wrong; six faults in the memory files found. `docs/STATUS.md`: the push line
    corrected, the P-009 and P-011 decision (D-022) added to what waits on him.
  - **Judgment calls:** two agents where the report said one; the two STATUS lines changed
    without being asked, as facts found false or missing; the other four faults left alone.
  - **Verified:** the key against the files and `git rev-list` before the agents ran; each of
    the six faults opened in its file; `scripts/check.sh`.
  - **Not verified:** the grades have one reader; the agents saw the titles of Claude's saved
    notes; one run per model; the questions were chosen by the session, not the founder.
- **Next:** the founder reads section 7 and says which, if any, to try: "Try the drill
  again with my questions", "Try a domain file on a practice dataset".
