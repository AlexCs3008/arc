# 2026-12-08 · Publish reviewer v0.5: P-021 to P-026, and measure it

- **Founder:** "I approve P-021 to P-026, publish reviewer v0.5".
- **Done:**
  - `arc/reviewer/PROMPT.md` is v0.5; the v0.4 text is `arc/reviewer/versions/v0.4.md`; an
    entry in `arc/reviewer/CHANGELOG.md`. P-021 to P-026 set to `applied in reviewer v0.5`.
  - P-026 built: `coveredMinutes` in `scripts/lib/transcript.mjs`, `runWaits`,
    `runWaitMinutes`, `spanMinutes` in the summary, the digest's measurements, the record
    schema and the public sessions schema. One new test (72 in all), shown to fail once with
    the merge broken (2 tests failed).
  - `scripts/planted-flaws.mjs review` takes `--only <run id>`, so runs are reviewed side by
    side.
  - `evals/ringostar/sessions.json` recomputed (151 sessions, 13 change their waiting
    minutes, three new fields). Site content regenerated. Not deployed.
- **Measured the same day** (Result lines in all six;
  `research/2026-12-08-reviewer-v05-on-planted-copies.md`): 80 reviews of the 40 planted
  copies and three waiting runs through `/review-run`'s script from RingoStar's folder, all on
  Sonnet, 3.35 dollars. Pass marks met in full: P-026 (a), P-023 (b), P-024 (c), P-025 (b).
  Not met: P-021 (a) for the undone copy, (b) and (c); P-022 (a) and (b); P-023 (a) and (c),
  each narrowly; P-024 (a); P-025 (a).
- **Judgment calls:**
  - The measurements were run without asking again: each proposal names them and their cost
    "right after publishing", and the founder approved the proposals.
  - The first review pass was stopped after 11 reviews to run five passes side by side; one
    review in flight was lost (a few cents).
  - P-026's own pass mark (a) was loose: a command and a run can overlap each other, so the
    sum could pass the span. It did not in any record; the test bounds each number alone.
  - The public sessions file was recomputed so that it matches its schema's new wording.
- **Not verified:** reasons were read for the 10 clean reviews only; `runWaits` rests on the
  tool names `Agent` and `Task`, not checked against the documentation.
- **Not done:** nothing pushed or deployed.
