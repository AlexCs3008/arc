# Status

Updated: 2026-11-21 (RingoStar and HR read `arc/ARC.md` through a link; site public since 2026-11-17)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- RingoStar and the HR agent read `arc/ARC.md` here (2026-11-21): `REA projects/ARC.md` is a
  link to it, and `~/.claude/agents/hr.md` names the new path. A new version reaches them with no
  further step.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with three tracks, architecture, decisions D-001 to D-019.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.3 (`arc/reviewer/`; v0.1 and v0.2 kept in `versions/`), the digest and review scripts; ten RingoStar
  sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- `/review`: reviews the running session and records your marks (E3.1). Works in every project;
  ARC's records in `docs/reviews/`, other projects' in `evals/local/<project>/records/` (D-019).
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
- The fine tuning of the site (D-015, roadmap F1 to F5) is built: a light, matte site that says
  it is a study; the home page a seven-screen tour; long texts in windows (D-016); the 3D view in
  plain three.js (D-017); the reviewer page; Changes (was History); evidence in words. Second
  visitor walk: `research/2026-11-16-site-second-visit.md`. Accepted by the founder as version 1
  of the website (2026-11-17). Public since 2026-11-17 at https://arc-study-self.vercel.app
  (W6, D-018); Lighthouse 100 on all five menu pages of the live site.
- A private GitHub repo as `origin`. Everything up to F5 is pushed (2026-11-16); the W6 plan and
  W6.1 to W6.3 are pushed (2026-11-17).
- Vercel project `arc-study`, linked from `site/` only, no Git connection. Standard
  Protection: the production address is public, previews need a Vercel login.

## How to run
- Check: `scripts/check.sh` (needs Node 24)
- Study: `node scripts/ringostar-study.mjs <ringo_star> <its transcripts folder> evals/ringostar/sessions.json`
- Review a session: `node scripts/session-digest.mjs <transcript> ringostar`, then
  `node scripts/review-session.mjs <id> ringostar`
- After a fresh clone: `lefthook install` and `npm --prefix site ci`
- Site: `node scripts/site-content.mjs` after changing an allowlisted file; `npm --prefix site run dev`
- Deploy: see `site/README.md`, "Deploying". `vercel` from `site/` is a protected preview;
  `vercel --prod` only on your word.

## Waiting on the founder
- W6.3, your check: open https://arc-study-self.vercel.app in a private window (not logged in to
  Vercel) and on your phone. A custom domain, if you want one, is your choice; it needs one
  redeploy with a new `SITE_URL`.
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree.
- Reviewer v0.3, your checks: in `evals/local/ringostar/reviews/SUMMARY.md`, read one run's
  review next to its manager's (the delegation line is marked fair). Try `/review-run` in a RingoStar manager session (possible since D-019), and `/review` inside an open run (neither tried).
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
- "Work through the waiting items" - the older items above (D-008, the
  reviewer and E2.3 checks), which you set aside for another session.
- "Propose the onboarding guide for ARC" - the proposals that make up ARC v0.2.
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Research how other teams structure agent work" - phase R1.
