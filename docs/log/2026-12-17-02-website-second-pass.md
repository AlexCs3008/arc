# 2026-12-17 · Website: a second pass, planned; corrections built (W9, W9.1)

- **Founder:** send five Opus agents to think about how the website could be more attractive,
  cleaner and more immersive, and collect what they say. Then "Start the plan".
- **Done:**
  - Five read-only agents, one lens each: a first visit (about 165 screenshots of the live
    site), visual craft, motion, outside references, the material. Their reports were read in
    the session and not kept as files.
  - W9 planned in `docs/ROADMAP.md`: five steps and the decisions for the founder.
  - W9.1 built: the generator credits a version only with the proposals in its "Proposals:"
    item (P-007 was listed under v0.4); the architecture model moved to v0.4 with the milestone
    ritual; the tour's heading and dots no longer jump; /architecture lines up; /changes and
    the /evidence tables work on a phone; the faintest grey passes 4.5 to 1 everywhere.
  - `docs/STATUS.md`: the Lighthouse line said 100 on all menu pages; the last run has home at
    97 and /architecture at 92.
- **Judgment calls:**
  - The agents ran on Opus, as asked, against the standing note to use Sonnet or Haiku.
  - "Start the plan" was read as: write the plan into the roadmap and build its first step.
  - The fake italic in the header was left for W9.2: fixing it means a new font file or a
    different look.
  - The milestone ritual's captions, the new grey and the tour's top alignment (see W9).
- **Verified:** `scripts/check.sh`; the new parser test fails on the old code; in a local
  browser at 1280 by 720, 1440 by 900 and 390 by 844: heading heights and dot positions
  measured on all eight tour screens, a swipe from 400 px down, and screenshots of /changes,
  /evidence and /architecture read by eye; contrast computed for the old and new grey.
- **Not verified:**
  - Lighthouse after the changes; Safari and Firefox; a real phone.
  - The reviewers' own measurements (counts of sizes, radii and spacings, browser support
    dates), except the contrast figures, the two data faults and the Lighthouse scores.
  - The milestone ritual in the 3D view was seen as a chip, not played step by step.
- **Next:** the founder looks at W9.1 and answers the decisions under W9; then W9.2 starts
  with a sketch.
