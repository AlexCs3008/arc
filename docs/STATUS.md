# Status

Updated: 2026-11-16 (website: W2 to W5 built; fine tuning F1 built, F2 to F5 next, D-015, D-016; not deployed)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with three tracks, architecture, decisions D-001 to D-016.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.3 (`arc/reviewer/`; v0.1 and v0.2 kept in `versions/`), the digest and review scripts; ten RingoStar
  sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- `/review`: reviews the running session and records your marks in `docs/reviews/` (E3.1).
- `/review-run`: reviews one agent run the session started. Both only when you ask (D-011).
  A manager's review shows each run as a block and has a sixth score, delegation (P-003, P-004).
- P-001 and P-002 approved, applied and measured (`research/2026-11-15-reviewer-v02-rerun.md`):
  scope now varies; "asked and done" still takes only two values.
- The website: plan approved (W1: allowlist D-012, direction A D-013, generation D-014). First
  version built (W2): `scripts/site-content.mjs` writes `site/content/` from the allowlist; the
  site has the home page with the 3D layers, ARC and reviewer versions, proposals, a plain
  history. W3: `/architecture`, ARC v0.1 in 3D with six rituals, every label quoted from the
  text, and a plain list. W4: `/history`, every version and proposal in order. W5: `/evidence`,
  metadata, share image; Lighthouse 100 on four pages. Not deployed.
- The fine tuning of the site (D-015, roadmap F1 to F5): a light, matte, story-led site that
  says it is a study. F1 built: light theme, six layer colours, the new menu, the author in the
  footer, long texts in windows (D-016). F2 to F5 not built. Behind it: `research/2026-11-16-site-references.md`
  and `research/2026-11-16-site-first-visit.md`. Screenshots of the site as built and a
  page-visit script are in `evals/local/site-fine-tuning/` (not committed).
- A private GitHub repo as `origin`. W1 to W5 are committed, not pushed.

## How to run
- Check: `scripts/check.sh` (needs Node 24)
- Study: `node scripts/ringostar-study.mjs <ringo_star> <its transcripts folder> evals/ringostar/sessions.json`
- Review a session: `node scripts/session-digest.mjs <transcript> ringostar`, then
  `node scripts/review-session.mjs <id> ringostar`
- After a fresh clone: `lefthook install` and `npm --prefix site ci`
- Site: `node scripts/site-content.mjs` after changing an allowlisted file; `npm --prefix site run dev`

## Waiting on the founder
- F1, your check: the colours and the type are what you meant by light, colourful and matte
  (`npm --prefix site run dev`, then any page; open a version from "Changes").
- The W4 and W5 checks (history tells why; evidence claims nothing extra) are carried into F4,
  because both pages are reworked there.
- Outside this repo, when you choose: replace `REA projects/ARC.md` with a link to
  `arc/ARC.md` here, and point `~/.claude/agents/hr.md` at the new path. Until then RingoStar and
  HR keep reading the old file, which equals v0.1.
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree.
- Reviewer v0.3, your checks: in `evals/local/ringostar/reviews/SUMMARY.md`, read one run's
  review next to its manager's (the delegation line is marked fair). Try `/review-run` in a manager session, and `/review` inside an open run (neither tried).
- E3.1, your check: `/review` worked when you typed it (2026-11-16). Still yours to say: it
  takes about two minutes or less, and the questions are the right three.
- E2.3, your check: open `evals/local/ringostar/reviews/SUMMARY.md` (now with the v0.2 reviews
  next to v0.1) and mark each of the ten sessions fair, partly fair or wrong.

## Observations waiting for a proposal
17 so far, from RingoStar, from applying ARC here, from E1 and from the reviewer:
`research/2026-11-15-observations-for-arc.md`. Input for phase A1 and the onboarding guide.

## Areas and owners
No agents yet. Ready for an owner once its first phase starts: `evals/` with `research/` (E1),
`site/` (W1). Not yet: `arc/` (little work until proposals flow). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next
Prompts you can type:
- "Continue with F2 to F5" (the fine tuning of the site, D-015), after your F1 check.
- "Implement W6" (first deploy to Vercel, on your word; preview first), after F5. Read first:
  W6 in the roadmap; check Vercel's current documentation before relying on it.
- "Propose the onboarding guide for ARC" - the proposals that make up ARC v0.2.
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Research how other teams structure agent work" - phase R1.
