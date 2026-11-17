# 2026-11-16 · F1 to F5: the fine tuning of the site before its first deploy

- **Founder:** "Implement F1 to F5: the fine tuning of the website before its first deploy. Stop
  after F1 for my check of the look, then continue through F5 when I say so."
- **Done:**
  - Light theme: off-white ground, six matte layer colours with a darker ink of each for text,
    a serif (Newsreader) for headings and lead text (D-016).
  - Header with the new menu (the story, how it works, the reviewer, evidence, changes) and the
    current page underlined; short labels on a phone. The footer names the author with a link to
    the GitHub profile.
  - A window for long texts: every ARC and reviewer version and every proposal opens over the
    page with its own address, a contents list, and the note on where the text comes from below
    it. Escape, Close and a click outside return to the page, its scroll position and the link
    that opened it. The old pages still resolve.
  - Wide tables, the timeline strip and code blocks scroll sideways and say so in words.
  - A first `/reviewer` page so the menu entry leads somewhere; F4 completes it.
  - Both 3D scenes recoloured so they read on the light ground; ARC's "Layer N" headings carry
    their layer's colour.
  - Tests: the contents list (shown failing once), a window for every version and proposal
    (shown failing once), the author in the footer.
- **Verified:** `scripts/check.sh` passes. Every menu page, a version, a proposal and the windows
  looked at in headless Chrome at 1440 and 390 wide; no page scrolls sideways at 390 or 360.
  Window behaviour scripted: open with the keyboard, Escape, click outside, Close, a link to the
  next proposal inside a window, a link to a section; focus and scroll return each time.
  Lighthouse (mobile, production build): accessibility 100 on eight pages (the menu pages, a version, a proposal), contrast passes.
- **Not verified:**
  - No real phone or touch swipe; phone width was emulated.
  - Safari and Firefox were not tried; the window relies on `<dialog>` and `color-mix()`.
  - The home page's 3D labels are still cut at the right edge (F2), and the architecture page
    still logs the React unmount error (F3).
- **Judgment calls:** see D-016; also the interim `/reviewer` page and keeping `/history` until F4.
- **Feedback round 1:** "It looks great please keep going" (F1 look accepted; continue to F5).
- **F2, the home page as a tour:** seven screens (the question and the state of the study, the
  problem, the idea, a day with ARC, how it is checked, what is known, what comes next), each with
  a drawn SVG figure built from the content files: the study loop, one session against three
  agents, the six layers, the start ritual, the reviewer and its scorecard, every conversation as
  a square, the versions on a line. The 3D hero is gone. The tour moves with buttons, arrow keys
  and swipe (a scroll-snapped track); without scripts or with reduced motion it is a plain page.
  Checked in headless Chrome at 320, 360, 390, 768, 1440 and 1920 wide: no label of any figure
  leaves the screen and the page never scrolls sideways (the tour bar overflowed at 360 and was
  fixed). The RingoStar sentence is on screen two, waiting for the founder's word.
- **F3, how it works:** the scene rewritten in plain three.js (D-017): `THREE.Timer`, three's
  `OrbitControls`, one HTML layer of labels moved by projection; React Three Fiber and drei
  removed, which removes the React unmount error and `THREE.Clock`. The page opens with "Start of
  a session" lit at step one; the active line is drawn thick with moving dots, the rest faint.
  Scene and caption fit 1440 by 900 and 390 by 844 together; on a phone the instruction line is
  hidden and the camera moves so no plate label leaves the canvas at 360 or 390. The rituals are
  cards; the file list and the 37 lines of "what moves" are folded. No console errors or warnings
  in the browser.
- **F4, the reviewer, changes and evidence:**
  - `/reviewer`: what it is, what it sees and cannot see, its six scores and three answers quoted
    from its own text, the models and cost from the review data, its limits, every version.
  - `/changes` (was `/history`, which now redirects): opens by saying all five proposals changed
    the reviewer and ARC is still v0.1; the timeline strip is kept; versions on a sideways rail;
    each proposal as three plain lines written for the site (`site/lib/story.ts`) with the full
    record in a window.
  - `/evidence`: "what this shows" and "what it cannot show yet" above the numbers; a line saying
    the reviewer's means moved because its rules changed; a "same score twice" column (107 of 130
    pairs in all); the table of every conversation replaced by one summary line and a link per
    conversation, each opening a new window with that conversation's numbers and scores
    (`/sessions/<id>`). Session ids inside proposals open the same window.
  - Mismatches: the scale is said one way everywhere (one to five, zero for "cannot tell"); the
    agents tile names the general sessions beside the seven agents and the eight-row table is
    gone; each reviewer row says how its scorecards were made (v0.3: 19, from 14 sessions, 5 of
    them twice); the footer no longer names an ARC version (F1). P-005's "three of four" is
    correct as written: four marks are the agent's, the fifth is the founder's; its plain line
    says so.
  - The dev server once looped reloading `/evidence`; a stale `.next/dev` cache, moved aside.
- **F5, finish and walk it again:** the share image, titles and descriptions in the new wording;
  Lighthouse mobile on the five menu pages: accessibility 100 and performance 100 on each (the
  tour dots were widened to pass the target-size audit). `docs/ARCHITECTURE.md` ("The website")
  and `site/README.md` rewritten. The first-visit walk repeated with three Sonnet agents:
  `research/2026-11-16-site-second-visit.md`. All three now say it is a study, name the author,
  RingoStar and what comes next. Fixed from their reports: the counts reconciled on the tour,
  charter, notes and inbox explained, the evidence table's terms explained, the 3D page's margin.
- **Pushed** to the private `origin` on the founder's word; nothing deployed.
- **Next:** the founder's checks for F2 to F5, then W6 on the founder's word.
