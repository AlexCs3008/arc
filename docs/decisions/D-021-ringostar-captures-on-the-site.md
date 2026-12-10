# D-021 · 2026-12-10 · RingoStar captures on the site, on a page in RingoStar's paper look
- **Status:** decided by the founder 2026-12-10 ("let's do paper not dark"; then, to the plan
  with its captures and words, "yea thats good implement"). The yes was to the plan as a whole;
  the founder confirms each capture when accepting W7.1, before anything is deployed.
- **Why:** The founder wants a showcase page for RingoStar on the site, built around screenshots
  of the game. D-003 allowed only numbers and agent names from other projects, and said more
  could be added item by item when the founder agrees.
- **Decision:**
  - **Captures:** three files copied from RingoStar's `research/ui-captures/` into
    `site/public/ringostar/`: `town.png` (the town square by day), `trail.png` (a run with its
    scene), `results.png` (the results after a song, with the founder's own scores). The
    allowlist names the folder; a test fails if anything else is in `site/public/`. No capture
    shows the story's text; the songs named are in the public domain.
  - **Numbers:** `evals/ringostar/team.json`, counts of inbox lines, decision files and
    founder's boxes, written by `scripts/ringostar-team.mjs`. Numbers and agent names only, as
    D-003 already allows; on the allowlist under this decision.
  - **Look:** RingoStar's light appearance: paper, ink, the series tints as blocks. The founder
    saw a dark version first and chose paper. The site's header is unchanged on the page.
  - **Type:** Archivo at its narrowest and heaviest, the closest open face to the game's own,
    installed as `@fontsource-variable/archivo` and served from the site, on this page only.
  - **Words:** three slides. The middle one names seven agents and what each did for one screen
    of the game, in words written for the site (`site/lib/showcase.ts`).
- **Consequences:** `site/public/` exists and is uploaded on a deploy. Anything else from
  RingoStar still needs its own yes. The captures are 960 wide and look soft on a large screen;
  sharper ones come from RingoStar's side. The team numbers are refreshed by running the script.
- **Supersedes / Superseded by:** widens D-003 for these files; the page is an exception to
  D-015's one colour per layer, not to its light look.
