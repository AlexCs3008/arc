# 2026-11-16 · Research and plan for the fine tuning of the site

- **Founder:** "Before going on to W6 I want to do some fine tuning of the frontend design and
  content of the website." Notes in `docs/FOUNDER_NOTES.md` (untracked by the founder's choice).
  Later: no sketch round; draft a prompt for a build session on another model.
- **Done:**
  - Looked at every page of the site as built in W5, at laptop width, with headless Chrome.
  - `research/2026-11-16-site-references.md`: fifteen sites opened, eight worth using, seven
    things to take from them.
  - `research/2026-11-16-site-first-visit.md`: three agents with no knowledge of the repo walked
    the site as a developer, a non-programmer on a phone and an agent-evaluation researcher;
    eight findings and ten proposed changes.
  - D-015: the site tells the story of a study; light, matte colour, sideways; windows for long
    text; the author named. Supersedes D-013.
  - Roadmap: phases F1 to F5 before W6, with criteria. Status updated.
- **Verified:** `scripts/check.sh` passes. The clipped layer labels on the home page were seen in
  a screenshot. The two issues on the architecture page were read from the browser console.
- **Not verified:**
  - The visitors are models playing a part; no person walked the site.
  - Phone screenshots were taken but looked at only by the phone visitor, not by this session.
  - The reference sites were not looked at on a phone or past the third scroll.
  - Whether six matte colours on off-white pass the contrast audit.
- **Judgment calls:**
  - The three visitor agents ran on the session's own model before the founder asked for cheaper
    ones; F5 names a model other than Fable for the second walk.
  - REA was not used for the reference sites; a short script reading the open page gave the facts.
  - The W4 and W5 founder checks are carried into F4, since both pages change there.
  - `site/AGENTS.md`, which `next dev` writes by itself, is left untracked for the build session
    to commit or ignore.
- **Next:** "Implement F1 to F5", in a new session.
