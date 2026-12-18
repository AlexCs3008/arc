# 2026-12-17 · Website: a second pass; the site becomes a lab notebook with ink birds (W9)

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
  - After W9.1 the founder asked for a preview of the "lab notebook" look, then for more awe:
    ink birds for the agents, the 3D view drawn in ink, paper that behaves like paper. Built
    behind a switch by agents on Opus, one per part, in rounds he looked at: the look on two
    pages, then all; windows as sheets and the tour as pages; /architecture in ink, then
    decluttered twice; a casting sheet of birds, a second in coloured inks, then the birds on
    the tour and on four more pages. On his word the switch was removed (D-026, W9.2).
  - A fault found on the way and fixed: a window's contents list scrolled the page behind it.
- **Judgment calls:**
  - The agents ran on Opus, as asked, against the standing note to use Sonnet or Haiku.
  - "Start the plan" was read as: write the plan into the roadmap and build its first step.
  - The fake italic in the header was left for W9.2: fixing it means a new font file or a
    different look.
  - The milestone ritual's captions, the new grey and the tour's top alignment (see W9).
  - The switch was removed by making the look constant, not by deleting the old paths; the
    glass drawing and the old window path stay in the code, unused.
  - I added the notebook pass over /changes, /evidence and the reader without being asked,
    because the version was to be deployed.
  - "An open study" became mono capitals; the 404 bird was dropped (it loaded on every page).
  - The founder's two messages ("after that we can deploy this version", "no need for the
    protected deploy preview") were taken as the word for production.
- **Verified:** `scripts/check.sh`; the new parser test fails on the old code; in a local
  browser at 1280 by 720, 1440 by 900 and 390 by 844: heading heights and dot positions
  measured on all eight tour screens, a swipe from 400 px down, and screenshots of /changes,
  /evidence and /architecture read by eye; contrast computed for the old and new grey.
  For W9.2: the check command; the production build served locally, eight pages at 1440 and
  390 wide with no console errors; Lighthouse 100 in all categories on six pages of that build;
  screenshots of each part read by eye after every round; no bird code in a build made with the
  switch off, while the switch existed.
- **Not verified:**
  - Lighthouse after the changes; Safari and Firefox; a real phone.
  - The reviewers' own measurements (counts of sizes, radii and spacings, browser support
    dates), except the contrast figures, the two data faults and the Lighthouse scores.
  - The milestone ritual in the 3D view was seen as a chip, not played step by step.
  - For W9.2: Safari, Firefox and a real phone; a real graphics card for the ink drawing
    (headless Chrome with software rendering was used); the agents' own counts and browser
    support dates.
  - Deployed to production (commit 7faa51c); the live pages were loaded and measured as above.
  - After the deploy, on "go ahead", read as the cleanup that was owed: the glass drawing, the
    old window path and the overridden rules removed, by three agents; 33 full-page pictures
    the same pixel for pixel before and after on a production build. Committed, not deployed.
- **Next:** the founder looks at the live site; a deploy of the cleanup on his word; W9.5.
