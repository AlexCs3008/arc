# 2026-12-10 · Plan the RingoStar showcase page (W7)

- **Founder:** a showcase page for RingoStar as a menu tab: one window, no scrolling down, two
  or three slides, as little text as possible, RingoStar's retro style, screenshots of the
  game; cinematic and professional. The outfitter may be used with a mock prompt.
- **Done:**
  - W7 planned in `docs/ROADMAP.md`: the design, four phases with criteria, and "Decisions for
    your review (W7)". No site code was written.
  - A sketch of the three slides was built outside the repo and looked at in headless Chrome at
    1440 by 820, 1920 by 1080 and phone width. It uses five captures read from RingoStar's
    `research/ui-captures/`; they were not copied into this repo.
  - A mock run of the outfitter (on Sonnet) for a site-designer agent that does not exist: 13
    queries, 13 candidates, 5 adopt, 4 try, 4 reject. It wrote nothing in the repo and
    installed nothing. Its findings are in the plan's criteria and decisions.
- **Judgment calls:**
  - The sketch was made although Plan mode writes no code: it lives outside the repo and is the
    quickest way for the founder to judge a look.
  - The plan uses the browser's own sideways scroll (the outfitter's finding), not the script
    the sketch moves with.
  - The sketch's display face (Archivo) was fetched from a public font host; nothing about the
    project was sent.
- **Not verified:** the sketch was seen as still images only, never moving, and not in Safari
  or on a real phone. The outfitter's claims about image sharpness inside Next's image
  component and inside a view transition are its guesses, marked so in its report.
- **Next:** the founder looks at the sketch and answers the W7 decisions; then "Implement W7.1".

## Later the same day: a first build, then planned again
- **Founder:** "Slide 3 about how ARC is being used to build the game yes ... go with your rec.
  implement"; then, after opening the sketch: "let's do paper not dark", look properly at how
  ARC is worked with in RingoStar for slide two, "then plan the ringostar page again".
- **Done:**
  - A first build of the dark page: `/ringostar`, a deck component on the browser's sideways
    scroll, Archivo, four captures in `site/public/ringostar/`, two new tests each shown
    failing once (a file in `site/public/` off the allowlist; the page's numbers against the
    evidence file). The site check passed (32 tests). Not committed; stopped when the founder
    changed the look.
  - RingoStar read again for how ARC is used there: roster, charters, inboxes, the runs note,
    the roadmap's steps for stop 1 and the scene run. Counts taken: 117 inbox lines (43 between
    agents), 140 decisions, 80 founder's boxes, 148 agent log entries.
  - A second sketch in paper, outside the repo, with a middle slide on one screen and the seven
    agents it passed through. W7 rewritten in the roadmap; D-021 written (uncommitted, with the
    first build).
- **Judgment calls:**
  - "implement" was read as a yes to the sketch's captures for a local build only; D-021 says
    they are not yet agreed one by one.
  - The first build is left in the working tree instead of thrown away: the deck, the tests and
    the font are reused in W7.2.
- **Not verified:** the dark build's keys, wheel and address were never driven in a browser (one
  headless screenshot of a slide opened by its address showed its words hidden; not looked
  into). Sketches were seen as stills only. The phone layout of the paper sketch's middle
  slide overflows; the plan folds the relay into two columns.
- **Next:** the founder looks at the paper sketch and answers W7.1 and the W7 decisions; then
  "Implement W7".

## Later again: W7 built in paper
- **Founder:** "yea thats good implement" (to the second plan and the paper sketch).
- **Done:** W7.1 to W7.4 except the founder's boxes and the preview; evidence is in the roadmap.
  - The page in paper with three day captures; a relay component for the middle slide.
  - `scripts/ringostar-team.mjs` and `evals/ringostar/team.json`; four counts in the site's
    evidence file.
  - `scripts/site-deck-check.mjs`: the page driven in the installed Chrome. Lighthouse 100 on
    the page.
  - D-021 written; `site/README.md` and the status updated.
- **Judgment calls:**
  - The one "implement" was read as all of W7, and as a yes to the three captures and the seven
    lines for a local build; their boxes stay open for the founder's look.
  - No preview deploy: it uploads the captures to Vercel, so it waits for the founder's word.
  - The browser check uses puppeteer-core, which is installed only because Lighthouse needs
    it; it is not named in `site/package.json`.
  - The phone menu's type was made smaller on every page so six entries fit one row.
  - The footer (author, source note) is hidden on this page to keep it one screen.
- **Not verified:** the page was never opened in Safari, Firefox or on a real phone; a touch
  swipe was not driven; the motion was judged from still screenshots and the check's states,
  never watched. The home page's local Lighthouse performance read 92 to 94 in this session;
  whether that is new was not looked into.
- **Next:** the founder opens `/ringostar` locally and answers the open boxes; then a protected
  preview on his word.

## Last: the third slide replays one session (W7.5)
- **Founder:** no screenshot on the third slide; a moving view of how the manager's sessions
  talk with the workers and with him. Then, on my first try (nine single messages as bubbles):
  not representative. It is one prompt with a complex task, several agents such as frontend and
  sound, the manager starts them, checks their work, and sends the next batch when a report
  comes back; they work in parallel trees; "you can do a way better job than that".
- **Done:** the first try removed. `site/components/Flow.tsx` draws the manager's conversation
  of 2026-12-07 as branches from main; data in `site/lib/showcase.ts`; counts from the sessions
  file. Browser check 65 of 65; D-021 and the roadmap (W7.5) rewritten.
- **Judgment calls:**
  - Which session: 2026-12-07, the one with the most runs from one conversation in the data.
  - Where each branch starts and ends is drawn by hand from the manager's log, not from
    timestamps; the order of merges is simplified. The counts are measured.
  - The lines under the drawing are my retelling of that log; three short quotes are his.
  - The first try was committed (88be761) before he saw it; this commit replaces it.
- **Not verified:** the movement was seen in stills only (mid-way and finished), never watched.
  Not opened in Safari, Firefox or on a real phone.
