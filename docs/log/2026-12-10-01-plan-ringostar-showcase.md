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
