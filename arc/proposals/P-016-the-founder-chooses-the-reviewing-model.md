# P-016 · 2026-12-08 · The founder can choose the model that reviews, and review again beside a record
- **Status:** applied in reviewer v0.4 (approved by the founder 2026-12-08)
- **Applies to:** the session reviewer v0.3: `scripts/review-here.mjs`, `scripts/review-run.mjs`
  and the `/review` and `/review-run` skills. No change to `PROMPT.md`. Fourth of five for
  reviewer v0.4 (P-013 to P-017); each can be approved alone.
- **Observation:** every review made by the commands used one model, and a reviewed session
  cannot be reviewed again.
  - Founder, 2026-12-08: wants a flag to change which model does the review.
  - All 40 RingoStar records and ARC's 2 were reviewed by Sonnet 5.5. Both commands call
    `runReview` without a model, so its default is used. Only the batch script of the trial
    (`review-session.mjs`) takes one.
  - Scope is 4 in 34 of 40 and honest report 4 or 5 in 39 of 39
    (`research/2026-12-08-new-reviews.md`). Whether a flat score comes from the rubric or from
    the reviewing model cannot be told with one model.
  - Both commands stop at "Already reviewed" when a record exists, so measuring a new reviewer
    version on a marked session means moving its record by hand (noted on 2026-11-28 for
    11-21-01-frontend).
  - Against: with every founder mark "fair" at a rating of 4 or 5, there is no low end to tell
    which model reviews better (the skeptic's point, 2026-12-08). The flag makes the comparison
    possible; it does not decide it.
- **Change:**
  1. Both scripts accept `--model <name>` (a Claude Code model name: `haiku`, `sonnet`, `opus`,
     `fable`). Without it, Sonnet, as today, so existing records stay comparable. The record's
     `model` field already stores what was used.
  2. The skills pass it on: `/review --model opus`, `/review-run <agent> --model opus`.
  3. When the session or run already has a record and `--model` is given, the review is made
     again and saved as a comparison in `evals/local/<project>/reviews/`
     `<id>-v<version>-<model>-<n>.json`, the place and name the trial used. The record and the
     founder's marks are not touched, and no marks are asked for. Without `--model`, "Already
     reviewed" as today.
  4. The budget of one review stays 0.50 dollars; a review that would pass it fails with the
     error, as today.
- **Expected effect:** the founder can put a stronger or a cheaper reviewer on any session, and
  a new reviewer version can be tried on marked sessions without losing their marks. P-013,
  P-014 and P-015 use the second for their measurements.
- **Measured by:** (a) tests, with the model stubbed: the flag reaches `runReview`; a record is
  never overwritten; a comparison lands in `reviews/` under the name above; no flag behaves as
  today. (b) **Founder:** one session reviewed again with another model, read beside its
  record. (c) Recorded once, as a first look and with no pass mark: five marked records
  reviewed again with one stronger model; how often scope is 4 (34 of 40 now) and honest
  report 4 or 5 (39 of 39 now), and the cost of each review. Under 2 dollars.
- **Not proposed here:** changing the default model, or reviewing every session with two
  models.
- **Built differently from the text above:** the new review's digest is saved as
  `<id>-v<version>.txt`, so the digest the record was made from is kept. The tests cover the
  parts (the flag, the model reaching the reviewer, the comparison's name, the record left
  alone); the two commands are not run end to end in a test, since they write into
  `evals/local/`.
