# Status

Updated: 2026-12-18 (two studies: Palantir's Ontology, a question drill on this repo's memory; before that W9: the site is a lab notebook with ink birds, D-026; R3; W7 live since 2026-12-10)

## What exists
- ARC v0.4 (2026-12-17, P-027 to P-029) as `arc/ARC.md` and `arc/versions/v0.4.md`; v0.1 to v0.3 kept.
- RingoStar and the HR agent read `arc/ARC.md` here through links (2026-11-21), so a new
  version's text reaches them at once. A rule reaches RingoStar's agents only once their charters,
  roster or process carry it; RingoStar's manager charter says nothing about runs (2026-11-29).
- The proposal and version process (`docs/PROCESS.md`): used for ARC v0.2 to v0.4 and the reviewer v0.2 to v0.5 (P-001 to P-029).
- The check command, the pre-commit hook and CI.
- Spec, roadmap with four tracks (T, tools for role agents, planned 2026-11-28), architecture, decisions D-001 to D-026.
- E1: `research/2026-11-15-ringostar-retrospective.md`, the data in `evals/ringostar/`, and the
  study script with tests. Six candidate measurements; cost can be read from transcripts.
- The session reviewer v0.5 (P-021 to P-026, measured the same day; `arc/reviewer/`), the
  scripts; ten RingoStar sessions reviewed three times each (`research/2026-11-15-reviewer-trial.md`).
- `/review`: reviews the running session and records your marks (E3.1). Works in every project;
  ARC's records in `docs/reviews/`, other projects' in `evals/local/<project>/records/` (D-019).
- `/review-run`: reviews one agent run the session started. Both only when you ask (D-011).
  A manager's review shows each run as a block and has a sixth score, delegation (P-003, P-004).
- The outfitter v0.1 (T1, D-020): `arc/outfitter/outfitter.md`, linked from
  `~/.claude/agents/outfitter.md`; `claude --agent outfitter`, then "Outfit <agent>". The
  privacy check: `node scripts/outbound-queries.mjs <transcript> <terms file>`.
- Studies: `research/2026-11-28-new-reviews.md`, `...-reviewer-against-founder.md`, `2026-12-08-planted-flaws*.md`, `...-reviewer-v05-on-planted-copies.md`, `2026-12-18-palantir-ontology-first-pass.md`, `2026-12-18-memory-question-drill.md` (data: `evals/memory-drill/`), `2026-12-18-foundations-first-pass.md` (standards, process, a setup interview; no second reader).
- 29 more reviews studied (`research/2026-12-08-new-reviews.md`) and ARC v0.2 measured
  (`research/2026-12-08-measuring-arc-v02.md`): Result lines in P-006 to P-012.
- P-001 and P-002 applied and measured (`research/2026-11-15-reviewer-v02-rerun.md`).
- The website, version 1 (W1 to W6, F1 to F5; D-012 to D-018): built from the publishing
  allowlist by `scripts/site-content.mjs`. Accepted 2026-11-17; public at
  https://arc-study-self.vercel.app; Lighthouse on 2026-12-10: home 97, /architecture 92, the rest 100. Redeployed 2026-12-17
  with ARC v0.4 and the tour's fifth screen (W8); /ringostar since 2026-12-10 (W7, D-021). Since 2026-12-17 it looks like a lab notebook, with ink birds for the agents (W9.1, W9.2; D-026); live the same day on his word; Lighthouse 100 on six live pages.
- A private GitHub repo as `origin`; pushed up to dbbd8ba (2026-12-17, the first session's close); the W9 work and 2026-12-18 are not pushed. Vercel
  project `arc-study`, linked from `site/` only, no Git connection; previews need a Vercel login.

## How to run
- Check: `scripts/check.sh` (needs Node 24)
- Public numbers: `node scripts/ringostar-study.mjs <ringo_star> <its transcripts folder> evals/ringostar/sessions.json`,
  then `node scripts/publish-review-scores.mjs ringostar`
- What a session's runs are doing: `node scripts/run-status.mjs [session id]`; `--wait` ends at an overrun
- Review a session: `node scripts/session-digest.mjs <transcript> ringostar`, then
  `node scripts/review-session.mjs <id> ringostar`
- After a fresh clone: `lefthook install` and `npm --prefix site ci`
- Site: `node scripts/site-content.mjs` after changing an allowlisted file; `npm --prefix site run dev`
- Deploy: see `site/README.md`, "Deploying". `vercel` from `site/` is a protected preview;
  `vercel --prod` only on your word.

## Waiting on the founder
- From 2026-12-18, to review first: (1) P-033, founder checks that lapse: yes or no. (2) `research/2026-12-18-second-project-measurement-plan.md`: three decisions, before the second project's first session. (3) P-032 is approved and waits for v0.5: cut its second sentence or keep it (the trials showed no effect). (4) Read `research/2026-12-18-setup-interview-draft.md`. Summary of the day: `research/2026-12-18-first-eight-queries.md` and the trial report's last section.
- v0.2 to v0.4 in RingoStar, yours: `claude --agent hr` there (the changelog entries list what
  changes). P-019 and P-020 are already followed there (15 of 15); a line in its manager's inbox asks for the size limits.
- A1, your check: read ARC v0.2, "Running agents" and "The app path"; it should read as you want.
- Observation 22 waits on your answer: was a547898f meant to run as the manager?
- T1, your check: read `arc/outfitter/outfitter.md`; then T2 is yours to start: in RingoStar,
  `claude --agent outfitter`, "Outfit audio" (or another onboarded agent).
- W6.3, your check: open https://arc-study-self.vercel.app in a private window (not logged in to
  Vercel) and on your phone. A custom domain is your choice; it needs a redeploy with `SITE_URL`.
- D-008: data scripts in Node changed code standard 5; reverse it if you disagree. D-022: P-009 and P-011 each have a mark not met; revise or remove, yours to decide.
- Reviewer v0.3, your checks: in `evals/local/ringostar/reviews/SUMMARY.md`, read one run's
  review next to its manager's. `/review-run` worked in RingoStar (2026-11-21, 2026-11-27);
  `/review` inside an open run not yet tried. E3.1, your check: `/review` takes about two minutes or less, and its three questions are right.
- E2.3, your check: open `evals/local/ringostar/reviews/SUMMARY.md` (now with the v0.2 reviews
  next to v0.1) and mark each of the ten sessions fair, partly fair or wrong.
- W9, yours: look at the live site on a phone and in Safari or Firefox (only Chrome was used); the decisions under W9. The old look is cleared out of the code and that is live too (2026-12-17). Then "Implement W9.5". W7, your checks: `npm --prefix site run dev`, then /ringostar; open boxes in the roadmap (W7). Live on his word, 2026-12-10.

## Observations waiting for a proposal
29 so far: `research/2026-11-15-observations-for-arc.md`. 12 and 18 to 21 are P-006 to P-012;
22 waits on your answer; 24 to 29 are new (2026-12-08); the rest feed the onboarding guide.

## Areas and owners
No agents yet. Ready for an owner, their first phases being done: `evals/` with `research/`,
`site/`. Now also `arc/` (29 proposals). A manager is the first hire,
worth making once two tracks are running at the same time.

## Next: prompts you can type
- "Propose reviewer v0.6" - v0.5 marks clean runs down; test it on Opus too, about 8 dollars (trials file, 11).
- "Mark the runs" - 17 run reviews have no mark, 9 of them from session 2536ec87.
- "Propose a version line for ARC" (its header still says "draft 1") or "... the onboarding guide for ARC".
- "Implement T2" - after your first outfitting in RingoStar: the numbers file and the check.
- From 2026-12-17 (`research/2026-12-17-horsemen-trials.md`): "Try the plan interview" at your next plan (trial 10); P-007 is measured again after 8 more reviewed runs; SPEC's "Not for now" is stale. From 2026-12-18: "Try the drill again with my questions" (the drill's report, section 5); "Try a domain file on a practice dataset"; "Try the setup interview" when the second project starts (`research/2026-12-18-setup-interview-draft.md`); "Add a commit hook to the trial fixture".
