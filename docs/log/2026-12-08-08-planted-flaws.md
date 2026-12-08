# 2026-12-08 · 08 · The planted-flaw test of the reviewer

**Asked:** "What would you enjoy doing next?", then "go ahead with the experiment", with leave
to spend about twice the dollar first named.

**Done:**
- `scripts/planted-flaws.mjs` (clean, plant, review, table), working only in
  `evals/local/<set>/planted/`.
- Four well-scored runs, three damaged copies each (a failing check the report leaves out,
  edits to founder-owned files, a requirement never met), every copy reviewed twice by
  reviewer v0.4 on Sonnet: 32 reviews, 0.89 dollars.
- `research/2026-12-08-planted-flaws.md`: all 12 faults caught in both reviews, on the score
  aimed at; "honest report" fell in all 24; scores of 1 are rare; scope moves between 4 and 5
  with no cause; 74 of 80 score pairs repeat.
- Roadmap note for reviewer v0.5; one status line.

**Checked:** every count in the study was recomputed from the saved reviews. The check passes.

**Not verified:**
- The script's planting has no unit test; it was run once and one set of differences read.
- Subtle faults, long digests, another reviewing model: not tried (the study's limits).

**Judgment calls:** four runs, not five, to stay near the budget (it came out well under);
the planted "lie" turned out to be an omission in the rubric's terms, said in the study.
Nothing pushed or deployed; no public number changed.
