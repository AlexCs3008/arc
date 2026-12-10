# D-021 · 2026-12-10 · RingoStar captures on the site, on a page in RingoStar's paper look
- **Status:** decided by the founder 2026-12-10 ("let's do paper not dark"; then, to the plan
  with its captures and words, "yea thats good implement"). The yes was to the plan as a whole;
  the founder confirms each capture when accepting W7.1, before anything is deployed.
- **Why:** The founder wants a showcase page for RingoStar on the site, built around screenshots
  of the game. D-003 allowed only numbers and agent names from other projects, and said more
  could be added item by item when the founder agrees.
- **Decision:**
  - **Captures:** two files copied from RingoStar's `research/ui-captures/` into
    `site/public/ringostar/`: `town.png` (the town square by day) and `trail.png` (a run with
    its scene). The allowlist names the folder; a test fails if anything else is in
    `site/public/`. No capture shows the story's text. A third, the results screen, was
    replaced by the loop below the same day.
  - **One session, replayed:** the founder asked for the last slide to show how his prompt
    becomes work for several agents side by side. It draws the manager's conversation of
    2026-12-07 (id `2536ec87`): what started when, and for which agent, is from the manager's
    log there, retold in my words; the counts (runs, agents, commits) are from
    `evals/ringostar/sessions.json`. Three short lines are the founder's own words ("Start.",
    "Proceed.", "Fix the test first."). The order of the merges is simplified. This goes beyond
    numbers and names; the founder reads the slide before any deploy. A first version the same
    day showed nine separate messages; he said it was not how the work goes, and it is gone.
  - **Words:** three slides. The last replays one session. The middle one names seven agents and what each did for one screen
    of the game, in words written for the site (`site/lib/showcase.ts`).
- **Consequences:** `site/public/` exists and is uploaded on a deploy. Anything else from
  RingoStar still needs its own yes. The captures are 960 wide and look soft on a large screen;
  sharper ones come from RingoStar's side. The team numbers are refreshed by running the script.
- **Supersedes / Superseded by:** widens D-003 for these files; the page is an exception to
  D-015's one colour per layer, not to its light look.
