# Status

Updated: 2026-11-28 (the 13 marked and unmarked reviews analyzed; E3.3's comparison written)

## What exists
- ARC draft 1 in the repo, unchanged, as `arc/ARC.md` and the frozen `arc/versions/v0.1.md`.
- RingoStar and the HR agent read `arc/ARC.md` here (2026-11-21): `REA projects/ARC.md` is a
  link to it, and `~/.claude/agents/hr.md` names the new path. A new version reaches them with no
  further step.
- The proposal and version process, written in `docs/PROCESS.md` (not yet used).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with four tracks (T, tools for role agents, planned 2026-11-28), architecture, decisions D-001 to D-020.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.3 (`arc/reviewer/`; v0.1 and v0.2 kept in `versions/`), the digest and review scripts; ten RingoStar
  sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- `/review`: reviews the running session and records your marks (E3.1). Works in every project;
  ARC's records in `docs/reviews/`, other projects' in `evals/local/<project>/records/` (D-019).
- `/review-run`: reviews one agent run the session started. Both only when you ask (D-011).
  A manager's review shows each run as a block and has a sixth score, delegation (P-003, P-004).
- The outfitter v0.1 (T1, D-020): `arc/outfitter/outfitter.md`, linked from
  `~/.claude/agents/outfitter.md`; `claude --agent outfitter`, then "Outfit <agent>". The
  privacy check: `node scripts/outbound-queries.mjs <transcript> <terms file>`.
- The 13 reviews analyzed (`research/2026-11-28-new-reviews.md`; E3.3's comparison in
  `research/2026-11-28-reviewer-against-founder.md`): 5 marked fair, one run reviewed before it
  finished, scope and delegation barely vary; observations 18 to 22, reviewer changes listed.
- P-001 and P-002 approved, applied and measured (`research/2026-11-15-reviewer-v02-rerun.md`):
  scope now varies; "asked and done" still takes only two values.
- The website, version 1 (W1 to W6, F1 to F5; D-012 to D-018): built from the publishing
  allowlist by `scripts/site-content.mjs`; a light, matte study site with a seven-screen tour,
  ARC v0.1 in 3D, the reviewer, Changes and evidence. Accepted 2026-11-17; public at
  https://arc-study-self.vercel.app, Lighthouse 100 on all five menu pages.
- A private GitHub repo as `origin`; pushed up to the 2026-11-21 work (2026-11-28). Vercel
  project `arc-study`, linked from `site/` only, no Git connection; previews need a Vercel login.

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
- T1, your check: read `arc/outfitter/outfitter.md`; it should read the way you want the
  outfitter to work. Then T2 is yours to start: in RingoStar, `claude --agent outfitter`,
  "Outfit audio" (or another onboarded agent).
- W6.3, your check: open https://arc-study-self.vercel.app in a private window (not logged in to
  Vercel) and on your phone. A custom domain, if you want one, is your choice; it needs one
  redeploy with a new `SITE_URL`.
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree.
- Reviewer v0.3, your checks: in `evals/local/ringostar/reviews/SUMMARY.md`, read one run's
  review next to its manager's (the delegation line is marked fair). `/review-run` worked in RingoStar manager sessions (2026-11-21, 2026-11-27); `/review` inside an open run not yet tried.
- E3.1, your check: `/review` worked when you typed it (2026-11-16). Still yours to say: it
  takes about two minutes or less, and the questions are the right three.
- E2.3, your check: open `evals/local/ringostar/reviews/SUMMARY.md` (now with the v0.2 reviews
  next to v0.1) and mark each of the ten sessions fair, partly fair or wrong.

## Observations waiting for a proposal
22 so far, from RingoStar, from applying ARC here, from E1, the reviewer and the new reviews:
`research/2026-11-15-observations-for-arc.md`. Input for phase A1 and the onboarding guide.

## Areas and owners
No agents yet. Ready for an owner once its first phase starts: `evals/` with `research/` (E1),
`site/` (W1). Not yet: `arc/` (little work until proposals flow). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next
Prompts you can type:
- "Mark the 8 runs" - your marks on the run reviews (`research/2026-11-28-new-reviews.md`,
  "What I need from you"), then "Propose reviewer v0.4" from its reviewer changes.
- "Implement T2" - after your first outfitting in RingoStar: the numbers file and the check.
- "Work through the waiting items" - the older items above (D-008, the
  reviewer and E2.3 checks), which you set aside for another session.
- "Propose the onboarding guide for ARC" - the proposals that make up ARC v0.2.
- "Propose the first changes for ARC" - phase A1, from the observations above.
- "Research how other teams structure agent work" - phase R1.
