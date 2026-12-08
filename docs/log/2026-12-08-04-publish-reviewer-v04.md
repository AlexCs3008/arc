# 2026-12-08 · Publish reviewer v0.4: P-013 to P-017

- **Founder:** "Go ahead": build the five approved proposals, publish reviewer v0.4, and run the
  measurements each proposal names (repeat reviews, under 3 dollars).
- **Done:**
  - `arc/reviewer/PROMPT.md` is v0.4; the v0.3 text is `arc/reviewer/versions/v0.3.md`; an entry
    in `arc/reviewer/CHANGELOG.md`. Three sentences changed: the final report (P-013),
    "verified" for an agent that may not run what it finds (P-014), "no waste" and waiting
    (P-015).
  - `scripts/lib/digest.mjs`: the final report kept whole to 12,000 characters and cut last,
    `reportCutChars`, the outfitter's `OWNS`, measurement names without "PerTask" for the
    commands. `scripts/lib/transcript.mjs`: model, Claude Code version, long commands.
    `scripts/lib/runs.mjs`: `runList`. `scripts/lib/record.mjs`: `--model`, comparisons saved
    beside a record, runs printed with a review. Both commands and both skills take `--model`.
  - `arc/reviewer/record.schema.json`: `ranOn`, `runs`, the new measurement names; the old
    names stay allowed, so older records still match.
  - 14 new tests (69 in all). Shown to fail once: with the final report cut at 3,000, the
    outfitter's line changed, and the long-command limit at ten minutes, 5 tests failed.
  - P-013 to P-017 set to `applied in reviewer v0.4`; what was built differently is written in
    P-016 and P-017. Site lines, `docs/STATUS.md` and `docs/ARCHITECTURE.md` updated.
- **Judgment calls:** the commands are tested by their parts, not end to end (they write into
  `evals/local/`). A comparison's digest is saved under the reviewer's version so the first
  digest is kept.
- **Next in this session:** the measurements, and the Result lines.
