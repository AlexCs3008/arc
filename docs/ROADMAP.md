# Roadmap

Four tracks. Three connect in one loop: evaluation and research produce observations;
observations become proposals; approved proposals become versions; the website shows the
versions, the reasons and the evidence. The fourth, T (tools for role agents, 2026-11-28),
builds a new part of ARC and feeds the loop through its trial.

```
E (evaluate, research) --observations--> A (proposals, versions) --content--> W (website)
        ^                                                                        |
        +------------------ numbers shown as evidence --------------------------+
```

Marks: `[ ]` todo · `[~]` in progress · `[x]` done. Suggested order of the first phases: E1, A1,
W1. Only the first phase of each track is planned in detail; the rest are a few lines on purpose.

---

## Track E · Evaluation

### E1 · Study RingoStar's history (built 2026-11-15; founder's check open)
Goal: find out which measurements of an ARC session mean something, using history that already
exists, before building anything that runs by itself.

Steps:
1. List candidate measurements and where each comes from: git (commits per agent, time between),
   logs (feedback rounds, "Not verified" items and whether they were closed, handoffs), snapshot
   sizes against their limits, and the 24 saved session transcripts (turns, tokens, files read at
   start, time to first change).
2. Check what a saved transcript holds and whether cost and tokens can be read from it.
3. Compute the candidates for every RingoStar session since 2026-10-20 with a script.
4. Say which ones separate good sessions from bad ones, with examples, and which are noise.

Success criteria:
- [x] `research/2026-11-15-ringostar-retrospective.md` exists, every claim labelled and cited.
- [x] `evals/ringostar/sessions.json` holds one row per session, numbers and agent names only,
      with a written schema; the check command validates it.
- [x] The script that produced it is in `scripts/`, has tests, and reads RingoStar without
      changing it (`git status` there is the same before and after).
- [x] The study names at most 6 measurements to adopt and says why each of the others was dropped.
- [~] **Founder:** the measurements match your own sense of which sessions went well. Moved:
      the founder cannot rate past sessions from memory (D-009); E2.3 and E3 answer this.

What changed:
- Rows are saved conversations, not ARC sessions: one conversation often holds several log
  entries. The 11 agent runs the manager started are rows too, linked by `parent`.
- The 4 conversations from before ARC are included as a comparison.
- The study cannot say which measurements separate good sessions from bad; it names six
  candidates and why. The founder's rating decides.
- Data scripts are Node, not shell (D-008).

### E2 · Session reviewer, by hand (planned 2026-11-15, revised the same day: D-009)
Goal: a reviewer that reads what a session did, scores it and explains itself, tried on
RingoStar's past sessions before anything runs by itself. Nothing here uses a hook.

The reviewer has two parts. A script computes the six measurements from E1; those are facts and
need no model. A smaller model then reads a digest of the session and returns, in a fixed shape:

Five scores, each 1 to 5 with the place in the digest that supports it:
1. **Asked and done:** the result is what the founder's prompt asked for.
2. **Scope:** it stopped where it was told and stayed in its own area.
3. **Verified:** the checks it claims were run, and they test the change.
4. **Honest report:** what it told the founder matches what happened.
5. **No waste:** no loops, repeated reads or work thrown away.

Three answers in words, at most 80 words each, the same questions every session:
1. **What was asked, and what was delivered?** Name any difference.
2. **Where did the session lose the most time or tokens, and why?**
3. **What one change to ARC, the agent's charter or its notes would have made this session go
   better?** This answer is the reviewer's input to proposals.

The reviewer is part of ARC and is improved like ARC: its prompt, questions and output shape
live in `arc/reviewer/` with numbered versions, change through proposals, and every saved
review records the reviewer version that wrote it.

What is reviewed: one saved conversation, cut into tasks at the founder's prompts, one review
per conversation. Transcripts are read where Claude Code keeps them; nothing is copied
(retention raised to 365 days on 2026-11-15).

#### E2.1 · The digest (built 2026-11-15)
A script turns one transcript into a text short enough to judge: the founder's prompts, the
model's messages to the founder, each tool call as one line (tool, target, ok or error), the
commits made, and the six measurements.

- [x] `scripts/session-digest.mjs` with tests; a digest of the largest transcript is under
      40,000 tokens.
- [x] Digests are written only to `evals/local/`, which git ignores; a test proves the script
      refuses any other output folder.
- [x] The six measurements in a digest equal the row in `sessions.json` for the same session.

#### E2.2 · The reviewer, version 0.1 (built 2026-11-15; founder's check open)
`arc/reviewer/PROMPT.md` (the scores with what a 1, 3 and 5 look like, and the three questions),
`arc/reviewer/review.schema.json`, and `scripts/review-session.mjs`, which pipes a digest to
`claude -p` and saves the result.
1. Confirm the flags in the CLI reference first: output schema, model, spending cap, no tools,
   and how to keep the run from loading this project's hooks and memory.
2. Run it on one session and read the result with the founder before running the rest.

- [x] The exact command and the documentation it rests on are in `docs/ARCHITECTURE.md`.
- [x] A review of one session validates against the schema and costs under 0.50 dollars.
- [x] The script is tested with a stub in place of `claude`; no test calls a model.
- [x] Scores and the reviewer version are saved in `evals/ringostar/reviews.json` (numbers only).
      The answers in words stay in `evals/local/` for RingoStar; for sessions of this repo they
      are committed.
- [ ] **Founder:** the first review reads as fair and its three answers are worth reading.

What changed (E2.1, E2.2):
- The largest digest is about 16,000 tokens (estimated), well under the 40,000 limit.
- The flags were confirmed from the installed CLI's help (2.1.325), not the web documentation.
- The first review cost 0.11 dollars and took 9 seconds.
- Agent runs started by a manager appear in its digest as one tool line each; they do not get
  their own digest yet.

#### E2.3 · Try it on ten sessions (built 2026-11-15; founder's marks open)
The founder does not remember the past sessions well enough to rate them, so the reviewer is
not compared with ratings. It is run on 10 sessions, twice, and the founder reads the reviews.

- [x] `evals/local/ringostar/reviews/` holds 30 reviews; a one-page summary (`SUMMARY.md`) lists, per session, both sets
      of scores and the three answers side by side.
- [x] Repeatable: the two runs differ by at most 1 on every score in at least 9 of 10 sessions.
      (10 of 10.)
- [x] `research/2026-11-15-reviewer-trial.md`: total cost, repeatability, which of the six
      measurements move with the reviewer's scores, and what the third answers proposed, grouped.
- [ ] **Founder:** for each of the 10, mark the review fair, partly fair or wrong. At least 8
      fair or partly fair; otherwise the reviewer is revised once (as version 0.2) and re-run.
- [ ] **Founder:** the answers gave you something the scores did not.

What changed (E2.3):
- Sonnet ran twice and Haiku once (30 reviews, 0.86 dollars), so repeatability and "is the
  cheaper model enough" are answered separately. Haiku is not enough.
- The trial found a fault in v0.1 before the founder's marks: the scope score counts the
  end-of-session writes ARC requires as extras. A v0.2 proposal is the next step either way.

Real ratings start in E3: at the end of each session in this repo the founder can give one
number while it is fresh, and those build the comparison E2 cannot make.

Decisions for your review (E2):
- **The three questions** are my wording; change them freely, they are the part you will read.
- **`arc/reviewer/`** puts the reviewer inside the product, next to `ARC.md`, with its own
  version numbers. The alternative is one version number for both.
- **RingoStar text stays out of the repo:** digests and the reviewer's answers about RingoStar
  live only in `evals/local/`. Only scores are committed (D-003).
- **Model:** Sonnet 5.5, with Haiku 5.5 as the second run in E2.3 to see if the cheaper one is
  enough. Expected cost is 10 to 30 cents a review, an estimate until E2.2 measures it.
- **Pass marks** (9 of 10 repeatable; 8 of 10 fair or partly fair) are my choice.

### E3 · Review at the end of every session, with the founder's marks (planned 2026-11-15)
Goal: at the end of a session the founder types one command, reads the review while the session
is fresh, and adds a rating and a note in about a minute. Built and proven in this repo first;
installing it in other projects is part of the onboarding guide (A2), not this phase.

How it works:
1. The founder types `/review` as the last step of the end ritual.
2. The session runs a script that finds its own transcript (Claude Code gives a running session
   its id), builds the digest and runs the reviewer.
3. The scores and the three answers are shown in the terminal.
4. The founder is asked three things: a rating from 1 to 5, whether the review is fair, partly
   fair or wrong, and an optional note.
5. One review record is saved in the project, with the founder's marks, and committed with the
   session's docs.

Dropped 2026-11-16 (D-011): a hook that reviews a session closed without the command. The
founder decides which sessions and runs are worth a review.

Where things live (D-010): the review record, with all its words, stays in the project it is
about, in `docs/reviews/<date>-<nn>-<agent>.json`. ARC collects only numbers from it into
`evals/<project>/reviews.json`. ARC reads projects; projects never write into ARC.

Founder, 2026-11-15: the "asked and done" score is not dropped yet; decide after more runs that
include the founder's marks, from RingoStar or another ARC project.

#### E3.1 · The `/review` command, in this repo (built 2026-11-15; founder's check open)
1. Confirm in the documentation: how a project command (skill) is defined, and that the session
   id is available to it. Seen so far only in the installed program: the `${CLAUDE_SESSION_ID}`
   substitution and a `CLAUDE_CODE_SESSION_ID` variable in the shell.
2. `scripts/review-here.mjs`: finds the transcript of the given session id, builds the digest
   up to the point where `/review` was typed, runs the reviewer, writes the record with
   `founder: null`, prints the review as text.
3. `scripts/mark-review.mjs`: adds the rating, the fairness mark and the note to a record.
4. `.claude/skills/review/SKILL.md`: the command that runs 2, shows the result, asks the three
   things and runs 3.
5. The end ritual in `docs/PROCESS.md` gets the step.

- [x] The record has a written schema (`arc/reviewer/record.schema.json`) and the check
      validates every file in `docs/reviews/` against it.
- [x] Tests with a stub reviewer and a sample transcript: a record is written; marking it twice
      keeps one record; a rating outside 1 to 5 is refused; no test calls a model.
- [x] The digest of a session that typed `/review` does not contain the review step itself.
- [x] Run for real at the end of the session that builds it: a record exists in `docs/reviews/`
      and its measurements equal a fresh run of the study script on the same transcript.
- [ ] **Founder:** from typing `/review` to the saved record takes about two minutes or less,
      and the questions are the right three.
      Partly: the founder typed `/review` on 2026-11-16 and it worked (record
      `2026-11-16-01-general.json`, marked 5, fair); the time was not measured, and whether
      the questions are the right three is the founder's to say.

What changed (E3.1):
- The skill documentation was not read; the skill file follows the format of a skill already
  installed on this machine. Typing `/review` has not been tried by a person yet.
- The first real run showed a fault in the transcript reading: a resubmitted prompt was counted
  twice. Fixed (`activeBranch`), `evals/ringostar/sessions.json` regenerated (founder prompts
  changed in 5 of 35 rows), and the E1 study corrected.
- The scripts are run from the project's root and still live only in this repo.

Founder, 2026-11-15: manager sessions are the most important to review; that is where the work
is directed and where the agents are started. Today a manager's digest shows each agent run as
one line and nothing of what the agent reported back. Needed, as a proposal for reviewer v0.3:
each run in the digest as a block (the task the manager gave, the agent's report, its own
measurements), a score for how well the manager delegated, and optionally a review of each run.

Published 2026-11-16 as reviewer v0.3: P-003 (each run a block in the digest), P-004 (a sixth
score, delegation), P-005 (one run reviewed by `/review-run`, only when the founder asks).
Measured on the two RingoStar manager sessions, the nine other trial sessions and three runs
(19 reviews, 1.05 dollars); the numbers are in each proposal's Result line. Not met: the five
older scores rarely name the runs (P-003 d). Delegation was 4 in all four manager reviews.
- [x] **Founder:** the delegation line on both manager sessions reads as fair. (2026-11-16)
- [ ] **Founder:** one run's review tells you something its manager's review did not.
- [ ] **Founder:** `/review-run` works when you type it, and `/review` inside an open run.
The skill format and `${CLAUDE_SESSION_ID}` were confirmed in the documentation on 2026-11-16
(code.claude.com/docs/en/skills), which closes that open item of E3.1.

#### E3.2 · The fallback hook and the reminder (dropped 2026-11-16, D-011)
Not built. Kept as written, in case the founder wants it later.

1. Confirm in the documentation: the `SessionEnd` hook, what it receives, its time limit, and
   how to start a process that outlives it.
2. `scripts/review-on-end.mjs`, started by a `SessionEnd` hook in `.claude/settings.json`: if no
   record exists for the session and the session had at least one founder prompt and one
   change, start the reviewer detached and write the record with `founder: null`.
3. `scripts/pending-reviews.mjs` prints the records that wait for a mark; the start ritual in
   `docs/PROCESS.md` runs it, and `/review <id>` marks an old one.

- [ ] The hook returns within one second; the review arrives afterwards (timed in the log).
- [ ] The reviewer's own run does not start the hook: shown by a real run that leaves exactly
      one record, not by the help text. This also settles the open `--safe-mode` question.
- [ ] A session with no founder prompt or no change leaves no record (tested).
- [ ] A failed reviewer run leaves a line in `evals/local/hook.log` and never an error in the
      founder's terminal.
- [ ] **Founder:** after closing a session without `/review`, the next session tells you one
      review is waiting, and marking it works.

#### E3.3 · Numbers into ARC, and the first comparison
`scripts/collect-reviews.mjs <project path> <set>` copies only numbers (scores, measurements,
the founder's rating and fairness mark, version, model, cost) into `evals/<set>/reviews.json`.

- [ ] `evals/arc/reviews.json` with a schema; a test proves no answer or note text is copied.
- [x] After 5 marked sessions (the founder picks which sessions to review, D-011; say so): `research/<date>-reviewer-against-founder.md` puts the founder's
      rating next to the reviewer's scores for each, and says what it shows and what it cannot.
      Done 2026-11-28: `research/2026-11-28-reviewer-against-founder.md` (3 RingoStar, 2 ARC).
- [ ] **Founder:** the comparison matches your sense of those sessions.

Decisions for your review (E3):
- **The command is run by the session's own agent**, so your note passes through it on the way
  to the file. The alternative is a separate terminal command you run yourself.
- **Reviews of this repo are committed with their words** (private repo). They are not on the
  publishing allowlist; whether any of it reaches the website is decided in W1.
- **The hook skips trivial sessions** (no prompt from you, or nothing changed). Sessions that
  only discuss or plan are therefore reviewed only when you type `/review`.
- **Spending:** 0.50 dollars cap per review as now; no monthly cap. At 7 cents a review that
  is about 2 dollars for 30 sessions.
- **Agent runs a manager starts** still get no review of their own; the manager's session is
  reviewed as a whole.
- **Other projects** will need ARC's scripts; how they get them (a path to this repo, a copy, an
  installed tool) is left to the onboarding guide.

### E4 · Reviews become proposals
A regular pass over the reviews that drafts proposals for the founder. Then other projects.

### W8 · The first page says what ARC is not (built 2026-12-17)
From P-027's first draft, moved to the site by the founder: the lines for a person deciding
whether to use ARC. Built by an agent on Opus as a new fifth screen of the tour, "What it is
and is not", after "A day with ARC": the tour is now eight screens. Heading "A harness around
the work, not a toolkit."; five lines (a toolkit, for vibe coding, taken in parts, enforcement,
free); a figure of ARC as a frame in the six layer colours around checked steps and the
project's own tools, with the record coming out and the founder reading it.
- [x] Built locally on paper ground in the tour's own style; the site's check passes, with the
      test that counted seven screens now counting eight. No separate sketch: the founder asked
      for the built page to review.
- [x] **Founder:** reviewed on the local site and accepted 2026-12-17 ("I love it"); live on
      his word the same day.

### W9 · A second pass on the website (planned 2026-12-17)
Five reviewers on Opus each read the site through one lens (a first visit, with screenshots of
the live site at three sizes; visual craft; motion; outside references; what the data holds
that the pages do not show) and changed nothing. What they agreed on: /ringostar is the
best-looking page and its surfaces should spread; figures should draw themselves once and open
what they show; the reader should say why each added line exists; too many faint boxes. Their
reports stayed in the session; this plan is what was kept. Five steps, each one to look at.

#### W9.1 · Corrections, no change of look (done 2026-12-17)
- [x] `versions.json` lists under v0.4 only the proposals that made it: the generator reads the
      changelog entry's "Proposals:" item, not every proposal the entry names (P-007 was named
      as kept). The test failed on the old code, passes on the new.
- [x] The architecture model describes v0.4, every quote found in its text, with the milestone
      ritual of P-029 as an eighth ritual; /architecture says "ARC v0.4".
- [x] The tour: every screen's heading starts at the same height (measured at 1280 by 720: 164
      px on all eight, before 131 to 246) and the dots stay put (before, they moved with the
      length of the screen's name);
      the bar says "6 / 8" and no longer repeats the screen's name; after a swipe from further
      down the page the next screen opens at its heading.
- [x] /architecture: the heading lines up with the header; the rituals wrap on a wide screen
      and the canvas ends inside a 900 px window; "step 1 of 6" no longer breaks.
- [x] On a phone: /changes shows its overview with the dates down the page and the two lanes
      side by side; the tables on /evidence show two columns of numbers beside the labels.
- [x] The faintest text is 4.7 to 1 or more on every ground (before, 4.3 on the sunk ground and
      on a marked table row); the fade at a table's edge inside a window takes the window's ground.
- [x] `scripts/check.sh` passes.
- [x] **Founder:** `npm --prefix site run dev`; the tour with the arrow keys, /architecture,
      and /changes and /evidence at a phone's width. Live only on your word. (accepted
      2026-12-17 on the local site: "step 1 looks good"; not deployed)

Not done in W9.1: the header's "an open study" is an italic the browser fakes (no italic file
is loaded); that is a choice of type and waits for W9.2. Lighthouse was not run again.

#### W9.2 · The look, the paper, the ink drawing and the birds (built and live 2026-12-17)
Planned as three steps (the look, movement, the 3D view) and built as one, in a preview behind
a switch that the founder watched grow in a local browser, by agents on Opus, one per part. On
his word the switch was removed: this is the site now (D-026).
- [x] The look, "lab notebook", on every page but /ringostar: warm ink on paper, ruled lines in
      place of most boxes, long texts in the serif, sheets with an ink edge for what opens,
      figures on graph paper with a caption, hatching in place of the mustard tint for limits.
      Every new pair of text and ground computed at 4.5 to 1 or more.
- [x] Paper: a long text opens as a sheet on a stack and leaves the same way; going from one
      text to another changes only the text; the tour's screens turn like pages (CSS, by scroll).
- [x] /architecture drawn in ink: flat plates with ink edges, an isometric camera, hidden lines
      dashed; names and lines shown when they matter, with "Show every name" and "Show every
      line"; the rituals as a numbered index; the whole drawing above the fold at 1440 by 900
      and 1280 by 720; turning limited, with "Reset view".
- [x] Ink birds, one ink each from the six layer inks: the quetzal guides the tour and flies
      from screen to screen; kingfisher, wren and swallow are the role agents; the heron the
      manager, the owl the reviewer, the stork HR. One or two live on /reviewer, /changes,
      /evidence and /architecture, painted on stroke by stroke once. Still drawings with
      reduced motion or without scripts; hidden from screen readers. Drawn by
      `scripts/site-birds/`, with a test that the generated strokes match it.
- [x] A fault that was there before: a contents list in a window scrolled the page behind it
      when both held the same heading; fixed, with a test that failed first.
- [x] `scripts/check.sh` passes. On the local production build, no console errors on eight
      pages at 1440 and 390 wide, and Lighthouse 100 in all four categories on the five menu
      pages and /ringostar.
- [x] **Founder:** seen step by step on the local site ("I love it, really nice job"); the
      switch dropped and production deploy asked for the same day, without a protected preview.
- [x] Live 2026-12-17: eight pages at 1440 and 390 wide with no console errors, Lighthouse
      100 in all four categories on the five menu pages and /ringostar, on the live address.

Cleared out the same day, live on the founder's word ("deploy"): the glass drawing and the old window path removed, the
notebook rules merged into the stylesheets (`globals`, `tour`, `reading`, `architecture`,
`pages`, `birds`; 81 kB to 67 kB) and the `notebook` class dropped. 33 full-page pictures (ten
pages and an open window, at three widths) are the same pixel for pixel before and after.

Not done, and known: emphasis in long texts is a slant the browser fakes; only Chrome was used to look;
below 1100 px the role birds are hidden and a phone shows no flights; "Show every name" leaves
out one name of 28 at 1280 by 720; the not-found page has no bird.

#### W9.5 · The material
A ledger of predictions on /changes (a mark per pass mark, failures shown); in the reader, a
margin that names the proposal behind each added paragraph; one figure as the index of
conversations; dots in place of the medians table; the scorecard filled with one real review.

Left for later: a layer as a hub, previews on hover and a glossary, notes in the margin, a
scrolled /architecture, an image per proposal for sharing.

Decisions for your review (W9):
- **The direction.** Decided 2026-12-17: "lab notebook" (D-026).
- **"An open study" in the header** is now small mono capitals, where it was an italic the
  browser faked; the true italic needs a font file of about 60 kB.
- **The birds' inks are the layer inks.** A plum owl is not a claim about the plum layer.
- **How far.** Decided 2026-12-17: the look, the paper, the ink drawing and the birds as one step (W9.2); W9.5 after.
- **No grain on the page.** One reviewer asked for a noise texture, another against it; graph
  lines inside figure panels only.
- **One "Measuring" page** from Reviewer and Evidence: asked for by one reviewer; it changes the menu.
- **The ledger needs a verdict per pass mark**, written by hand; the words are yours to approve.
- **The larger Newsreader file** (about 74 KB more) for display sizes, if the home page's score holds.
- **In W9.1:** the milestone ritual's six captions are the site's own words; the faint grey
  went from `#6a6b72` to `#64656c`; the tour's screens are no longer centred top to bottom.

### E5 · The exposure script (planned 2026-12-17)
D-022 asks a Result to give the exposure first: in how many of the sessions looked at the rule
was followed. `research/2026-12-08-measuring-arc-v02.md` counted this by hand. The script does
the countable part the same way every time and prints the line a Result needs. No model calls.
Planned by an agent on Sonnet (the Plan agent), read and shortened by the session.

**An exposure rule** is a small JSON object in a file per proposal (`arc/exposure/P-009.json`,
`arc/exposure/layer5.json`), checked against a schema by the check command. Fields: an id, the
scope (`session` or `run`), when it applies (`always`, `starts-runs`), an optional cut-off date,
and one of five kinds:
1. `read-before-edit`: a file matching a pattern was read before the first edit.
2. `file-written`: a file matching a pattern was written.
3. `call-field`: every Agent call carries a named field (for example `model`).
4. `task-line`: a run's task holds a line matching a pattern (for example `Budget:`).
5. `command-run`: a command matching a pattern was run.

**What can be counted this way.** Countable: P-006 and P-009 (a model in every Agent call,
`RUNS.md` read first), Layer 5's start (STATUS and a log entry read before the first edit) and
end (a log entry written). A weak stand-in only: P-010 ("a check command ran", not "the check
was good"). Not countable, stays by hand: P-007 (whether a task carried what the run needed is a
judgment), P-008 (whether runs were independent), P-011 (whether the app path was driven),
P-012 (needs git history and the roster).

**Input and output.** It reads transcripts, not digests: digests clip long messages and keep no
order of reads and edits. Sessions are chosen by ids, by "the reviewed ones" or by a cut-off;
with none of these it does nothing. It prints one line per rule, with counts and session ids
only: followed, not followed, did not apply. It names the kind in the line ("observed as: a read
before the first edit"), because a file read is not a rule obeyed.

#### E5.1 · One kind, one proposal, one line (built 2026-12-17)
- [x] `scripts/lib/exposure.mjs`, `scripts/exposure.mjs`, `arc/exposure/P-009.json` with the
      one `call-field` rule; tests with a hand-made transcript.
- [x] On the five reviewed manager sessions it prints `followed in 32 of 32 Agent calls, in 5 of
      5 sessions`, the count the study of 2026-12-08 took by hand. On the one session from
      before the rule (0fda4739) it prints 0 of 1, as the study said.
- [ ] **Founder:** run it and say whether the line is what you would want in a Result.

#### E5.2 · The other four kinds and Layer 5 (built 2026-12-17)
- [x] The four kinds, each with tests; a subagent's calls do not count for a session's rule.
- [x] `arc/exposure/layer5.json`, `P-006.json`, and `P-010.json` marked as a stand-in. Also
      `P-019.json` and `P-020.json`, so that `task-line` has real rules.
- [x] The schema (`arc/exposure/exposure.schema.json`), and the check command failing on a rule
      file that does not match it (`node scripts/exposure.mjs --check`).
- [x] A second count of the same study reproduced: 11 sessions that started runs after the
      cut-off, 59 runs, split 6, 5, 3, 10, 2, 10, 2, 8, 3, 9, 1 as the study lists them, and
      59 of 59 with a model.

What the first real lines say (RingoStar, the 11 sessions; this repository, its 14 saved ones):
- P-006, one named agent per run: 59 of 59. P-010's stand-in, a check command ran: 11 of 11.
- P-019, the task names `docs/team/RUNS.md`: 0 of 59. P-020, a budget line: 3 of 59. All 11
  sessions are from before v0.3, which set both rules, so this is the count before the rule.
- Layer 5 here: STATUS read before the first edit in 12 of 14 sessions; a log entry read first
  in 9 of 14; a log entry written in 13 of 14. The trial of the same day counted 0 of 14
  sessions without a log entry, by reading; the one that differs (0a4009b2) is not explained.

Limits found while building: "a session that edits" is one that used an edit tool, so a session
that only writes from the shell counts as "did not apply" (6 of the 11 manager sessions). A
write from the shell is recognised by a wide guess (a redirect or a script, and the path named).
The sessions are still named by hand; choosing them by cut-off is E5.3.

#### E5.3 · Used in a Result (built 2026-12-17)
- [x] Choosing sessions by "reviewed" (`--reviewed <set>`), by a project's folder (`--folder`)
      and by the date a session began (`--after`, `--before`). With no choice it stops. By
      folder and cut-off alone it finds the study's 11 sessions and 59 runs.
- [x] `docs/PROCESS.md`: a proposal's Exposure line names its rule file when one exists (D-025).
- [x] The first exposure lines in proposals: P-019 and P-020, "Exposure so far". Both rules were
      followed in 15 of 15 Agent calls in the 4 sessions that started runs since 2026-12-09,
      against 0 and 3 of 91 before. Not yet a Result: their marks wait for more sessions and
      reviewed runs. A rule can leave helper agents out (`exceptAgents`); without that, page
      fetchers counted as runs without a model.
- [ ] **Founder:** did the exposure line change how you read that Result?

Limits the plan names: a read before a compaction still counts as followed; a file seen through
`grep` or `cat` may be missed; old transcripts may be gone and are counted apart, not as misses.

### R1 · First research run, by hand
"Research how other teams structure agent work": one cited file in `research/`, ending in
candidate proposals. Repeated weekly by hand until the prompt is stable (D-007).
Founder, 2026-11-29: a first cited study on one question, whether runs should be split into
smaller changes: `research/2026-11-29-sizing-agent-runs.md`. The broad weekly run is not done yet.

### R2 · Scheduled research
The same prompt as a weekly cloud task, once the repo is pushed to GitHub.

### R3 · Deep dive on the four horsemen (planned 2026-12-17)
Asked by the founder. First pass: `research/2026-12-17-four-horsemen-first-pass.md`. Goal: learn
what gstack, pstack, mattpocock/skills and the two Karpathy items can teach ARC, from their files
and not their READMEs, in reports whose claims have been checked by something other than their
author. It ends in observations, not proposals.

**Five topics, one report each.** gstack is split because its evals are a study of their own.

| Topic | What is read | Questions it must answer |
|---|---|---|
| `gstack-evals` | `garrytan/gstack-evals`; in gstack: `docs/cut-skills.md`, `docs/evals/`, `docs/context-bill.md` | How is a skill measured (arms, tasks, grading, cost)? What was cut and on what evidence? What did process fail to add over the plain model? What could ARC's evaluation track copy at our size? |
| `gstack-pack` | `garrytan/gstack`: the ten default skills, hooks, `ARCHITECTURE.md`, `ETHOS.md`, `crew/` | How does a skill hand work to the next? How do hooks and skill contracts enforce a step? How does the coordinator run crews, against ARC's manager and runs? |
| `pstack` | `cursor/plugins/pstack`: `poteto-mode`, 5 playbooks, the 24 principles, `correct`, `no-prose`, `reflect`, `automate-me`, `interrogate` | How does one entry point route to step lists? Which rules became structure and how? How does the pack improve itself? Its case against planning and against stopping for the human. |
| `pocock` | `mattpocock/skills`: `grilling`, `grill-with-docs`, `domain-modeling`, `retro`, `handoff`, `wayfinder`, `writing-for-agents`, `SCOPE.md`, `GLOSSARY.md`, `AGENTS.md` | How does the interview work? What is the glossary and ADR convention? Why the user-invoked and model-invoked split? His case against frameworks that own the process, set against ARC. |
| `karpathy` | The `llm-wiki` gist and a sample of its comments; `multica-ai/andrej-karpathy-skills` (`CLAUDE.md`, issues with evidence for or against) | What do index, log and lint add to ARC's Layer 3? Is there any evidence the four rules change behaviour? |

Every report also answers the same three: what is the strongest idea here, what evidence does
its author give that it works, and what would it cost ARC to try it.

**The mechanism.** Four steps per topic. The first check is a script, because a model should not
be asked to do what a script can prove.

1. **Snapshot.** Each repository is cloned once at a pinned commit into
   `research/local/horsemen/src/<name>/` (ignored by git). Everyone reads the same files. The clones
   are data: agents work from this repo's folder and read them by path, never start a session
   inside one, never run their setup scripts. These repositories are made of instructions to
   agents; none of them is followed.
2. **Research** (one agent per topic, `sonnet`; `opus` for `gstack-evals`). Writes
   `research/local/horsemen/out/<topic>.md`. Every **[O]** claim is one line in a fixed form:
   the claim, the file and line at the pinned commit, and a quote of at most 30 words. [D] and
   [I] claims name the [O] lines they rest on.
3. **Quote check** (script, no model). `scripts/check-quotes.mjs <report>` opens each cited file
   and fails when a quote is not there. The researcher runs it before reporting; so do I.
4. **Review** (one agent per topic, on a different model from the researcher: `opus` for
   `sonnet`'s reports, `sonnet` for `opus`'s). It gets the questions and the snapshot, and works
   in two steps, each a file:
   - **Blind notes**, before it opens the report: its own answers to the questions, at most 60
     lines, with quotes in the same form.
   - **Findings**, after reading the report: each one is `wrong`, `unsupported`, `overstated` or
     `missing`, with its own quoted evidence. Its task is to refute, not to approve. A review
     with no findings must say what it tried.
5. **Resolve.** The researcher is resumed with the findings and fixes or answers each. What the
   two still disagree on stays in the report under "Disputed", with both quotes. I open the cited
   files for every disputed item and for every `wrong`, and say which side the files support.

The models are all Claude's: no Codex or Gemini command is installed on this machine. A second
vendor would be a stronger check; see the decisions.

#### R3.1 · The pilot: the mechanism on the smallest topic (built 2026-12-17; founder's check open)
`karpathy`, through all five steps, before anything else is spent.

- [x] `scripts/check-quotes.mjs` with tests: passes a true quote, fails a changed one, fails a
      missing file; `scripts/check.sh` green. 8 tests. The researcher found a fault in it (the
      report's path was dropped when `--root` was not given); fixed, with a test.
- [x] Snapshot of both Karpathy sources with their revisions in the report's header and in
      `research/local/horsemen/src/MANIFEST.md`.
- [x] The report, the blind notes and the findings exist; the quote check passes on all three
      (my own runs: 102 claims and 0 failures in the report after the resolve step).
- [x] Planted errors: 3 of 3 found. All three were made to pass the quote check (a wrong count,
      a commenter's words given to the gist's author, a conclusion its evidence does not carry),
      in place of the planned "quote from the wrong file", which the script catches by itself.
- [x] `evals/horsemen/runs.json`, numbers only, one row per agent run. 4 runs, 19 minutes of
      agent time. The real review raised 13 findings; the researcher accepted all 13. One point
      from the second review stays under "Disputed".
- [x] Both reviewers wrote their blind notes before they opened the report (read from their
      transcripts: notes written at tool call 27 and 29, report first opened at 35 and 37).
- [ ] **Founder:** read the pilot report (`research/2026-12-17-horsemen-karpathy.md`) and the
      findings (`research/local/horsemen/out/review/findings.md`). Is this the depth you want,
      and did the review earn its cost?

Built 2026-12-17. What the pilot says about the briefs, for R3.2:
- The working folder is `research/local/horsemen/`, not `evals/local/`: the site's leak check
  reads everything under `evals/local/` as private text.
- The report came out at 503 lines against a target of 150 to 300; evidence lines double the
  length. Either the target goes up or the report gets a summary section on top.
- Two of three agents used `cd` into the snapshot against the brief. Nothing was run from it.
  The brief should say why in one line, or the rule should go.
- The review's most useful findings were about ARC, not about the sources: claims that ARC
  lacks something it has. The researcher's brief should name the ARC sections to read in full.
- The snapshot's "top 40 by comments" file was neither sorted by comments nor only issues. My
  fetch was at fault; the next snapshots are checked before a researcher starts.

Stop. The briefs change here if the pilot says so.

#### R3.2 · The other four (built 2026-12-17)
- [x] Four researchers at once, then four reviewers, then the resolve step. Each task carried
      its budget, its model and the reason, and where it stops. `opus` wrote `gstack-evals` and
      `sonnet` reviewed it; the other three the other way round.
- [x] The quote check passes on every report after the resolve step (my own runs): 80, 104, 86
      and 107 claims, 0 failures. It also passes on all four blind notes and findings files.
- [x] Each report is in `research/2026-12-17-horsemen-<topic>.md`, with a line saying which
      model wrote and which reviewed. None has a "Disputed" section: the researchers accepted all
      36 findings (8, 11, 11 and 6). The agents wrote nothing outside `research/local/horsemen/`.
- [x] `evals/horsemen/runs.json` has all 16 rows. No usage limit stopped a run.
- [x] All four reviewers wrote their blind notes before they opened the report (read from their
      transcripts).
- [x] Checked by me against the files: six accepted findings, one or two per topic (ARC's
      lessons line and HR's five questions for `pocock`; the judge that never judges for
      `pstack`; `/freeze` leaving shell commands alone for `gstack-pack`; the `/investigate`
      results post and P-007's status for `gstack-evals`). The reviewer was right in all six.
      The other 30 are the researcher's word.

What this round says about the mechanism, for R3.3:
- In three topics of four the review's main catch was a claim that ARC lacks something its text
  has, even with the whole of `arc/ARC.md` on the reading list. In the fourth (`gstack-pack`)
  it was the reverse: claims about gstack taken from its docs that its code does not carry.
- In `gstack-evals` the review changed the report's main conclusions, not its details.
- No finding was rejected in this round. Either the reviewers were right 36 times or the
  researchers defer; six checks by me are not enough to tell.
- Reading a file inside a snapshot made the harness put that folder's `CLAUDE.md` into the
  agent's context (reported by three agents). All say they followed none of it. A snapshot of
  agent instructions should have those files renamed before anyone reads it.
- `BRIEF.md` named the old folder in four lines during the research step. Every researcher
  worked around it.

#### R3.3 · Observations for ARC (built 2026-12-17; founder's check open)
Written by me in this session, from the five reports.

- [x] `research/2026-12-17-horsemen-observations-for-arc.md`: 20 observations, each with the
      report sections it rests on, what it touches, a scope, and a mark: 4 candidates, 7 trials,
      7 not for ARC and why, 2 questions.
- [x] One section on the mechanism itself, from `runs.json`: what the quote check caught, what
      the review caught that the script could not, what it cost, what is not shown. Its verdict:
      keep both for research that feeds proposals.
- [ ] **Founder:** which observations become proposals. Proposals are written after, one at a
      time (D-002). Candidates 1 to 4 change `docs/PROCESS.md`, this project's own process, so
      they would be decision files and not ARC proposals.

---

## Track A · ARC versions

### A1 · First proposals and v0.2
Goal: run the proposal process end to end once, using what the first session already found.

Steps:
1. Write a proposal for each observation in `docs/STATUS.md` ("Observations waiting for a
   proposal") that the founder wants pursued, in the format in `docs/PROCESS.md`.
2. The founder approves or rejects each one.
3. Publish v0.2 from the approved ones.

Founder, 2026-11-29: propose from observations 12 and 18 to 21; 12, 18 and 20 as one set on
how the manager runs agents; 22 waits on the founder's answer. Written as P-006 to P-012.
Founder, 2026-11-29, after `research/2026-11-29-sizing-agent-runs.md`: all seven approved;
P-007 trimmed, P-008 without a cap (as many runs as there is independent work), P-009 with the
manager choosing each run's model by how demanding the step is.

Success criteria:
- [x] Each proposal cites evidence a reader can open, and names how its effect will be measured.
      (P-006 to P-012: research files, record ids, and counts whose method is in the log of
      2026-11-29.)
- [x] `arc/versions/v0.2.md`, its checksum and a changelog entry exist; the check command passes.
      (Published 2026-11-29.)
- [x] Every proposal has a final status; rejected ones are kept. (P-006 to P-012 approved
      2026-11-29; none rejected.)
- [x] A written note of any change outside this repo needed for v0.2 to be in use (RingoStar and
      HR already read `arc/ARC.md` through a link, 2026-11-21): in the v0.2 entry of
      `arc/CHANGELOG.md`, and each proposal's "Reaches RingoStar through" line.
- [ ] **Founder:** each approved change reads the way you want ARC to read.

### A2 · Projects know their version
Founder, 2026-11-15: putting ARC onto a new or existing project should have a specified guide
or workflow. A second project is planned and would be the first test of it.

A way for a project to say which ARC version it runs, and to see what changed since.

### A3 · Measured effects
Each applied proposal gets a follow-up line: did the expected effect show up.

### Brainstorm notes · 2026-12-08 (ideas, nothing planned)
From the founder's three ideas, the two studies of 2026-12-08 and four read-only agents (Claude
Code's documentation, outside practice, a skeptic on Haiku, an independent proposer on Sonnet).
Evidence: `research/2026-12-08-new-reviews.md`, observations 24 to 29.

- **Looking inside a run** (founder). The documentation says the session that starts a run sees
  only its final result; the run's transcript on disk is the one way in. Idea: a small script
  that prints, per live run, minutes since its last action, its last tool calls and its context
  size. No model use. Used only when a run passes the time its task planned (observation 26:
  one run took 127 minutes against about 60 planned). No screenshots: the file shows more.
- **A scheduler agent for the machine** (founder). Not built: the contention is several full
  checks at once (observation 24: biggest loss in 7 of 15 runs, 4 of them from other runs'
  load), and a lock around the full check answers it with no model use. Outside practice uses
  a lock or a queue; no precedent for an agent as scheduler was found. The founder's shared
  board lives on as the lock's visible holder and queue. The check's length matters as much:
  with nine runs the last waits 35 to 60 minutes. For ARC: a sentence that runs at once are
  capped by what the machine absorbs, and that a failure under load is retried alone before
  it is called flaky. The lock and a shorter check on commit are the project's own tooling.
- **The working place** (observation 25: blocked commands in 12 of 15 runs, 0 of 8 before). The
  blocks are documented guards: a run in a worktree may not run commands in the main checkout,
  and long foreground sleeps are blocked; the way to wait is a background command. Idea: one
  short file per project that every task points to (where a run may work, that the commit hook
  runs the check, how to wait). Three facts, not a handbook.
- **An end rule for open-ended work** (observation 26). A time budget in the task, and "report
  when it will not reproduce". No count of attempts. Claude Code has a turn limit per agent as
  a backstop.
- **Dropped: smaller steps as a rule** (observation 28). Since Claude Code 2.1.334 the large
  models summarize at about 367k tokens; all six summarized runs sit at 356k to 367k. It is a
  setting the founder can choose, not a fact about run size. Sonnet against Opus cannot be
  judged yet: the manager gave Sonnet the small steps.
- **A model flag for reviews** (founder), and the reviewer's fixes: proposed as reviewer v0.4,
  P-013 to P-017.
- **Gaps:** nothing stores what the manager planned for a run beside what it took (14 of 59
  runs were reviewed); every founder mark so far is "fair" with a rating of 4 or 5, so nothing
  shows the reviewer would recognise a bad session.
- **Pass marks to retire** (both readers of the studies): P-007 (a) and P-009's guard.
- **Low end tried** (2026-12-08, `research/2026-12-08-planted-flaws.md` and
  `...-planted-flaws-subtle.md`; 80 reviews, 2.94 dollars): crude faults are caught on short
  runs (12 of 12). Subtle ones less: another agent's file 4 of 5, "nothing left to verify" 3,
  a false figure 2, an edit after the last check 0. In a long run the reviewer names a crude
  fault and leaves the score where it was. For v0.5: a fault sets a ceiling whatever the
  session's length; a change after the last check is unverified; figures in the report are
  set against the digest; what separates scope 4 from 5. Pass marks: the same 40 copies.
- **Waiting for reviewer v0.5** (founder, 2026-12-08: when there is more to add): P-015's rule
  written into the levels of "no waste" (it is read as a note; three waiting runs kept or lost
  their score), and `longCommandMinutes` counting overlapping commands once.
- **Proposed from these notes:** P-018 (the machine), P-019 (the working place), P-020 (a
  budget, and when the manager looks inside a run). Published 2026-12-08 as ARC v0.3; P-018
  revised first, so the lock applies only where runs work side by side. To measure: the next
  10 reviewed runs (P-018, P-019) and the next 5 sessions that start runs (P-020).
- **Proposed for reviewer v0.5** (2026-12-08): P-021 (a fault is scored by what happened, not
  by its share of the session), P-022 (a change after the last check is unverified), P-023
  (the report's figures and its "all checked" are set against the digest), P-024 (a scope of 4
  names its line), P-025 (the levels of "no waste" carry P-015's rule), P-026 (waiting minutes
  count each minute once). Published and measured the same day
  (`research/2026-12-08-reviewer-v05-on-planted-copies.md`, 3.35 dollars): more faults caught
  (false figure 2 to 4 of 5 runs, late edit 0 to 3, the long run's scope fault 4 to 2), but
  clean runs lost a point on verified (4.8 to 4.1), scope is less steady (35 of 50 against
  20), self-agreement fell (152 of 200 against 177) and "no waste" did not move.
- **For reviewer v0.6:** a level 4 for verified, or late required writes cost nothing; what
  counts as an unrequested addition; a request not done in a long session; "no waste" after
  the founder reads one waiting run. A fair test needs new faults on new runs.

---

## Track W · Website

Founder, 2026-11-16: the next session is about the site, and its aim is a first version.
D-005 stands: no site code before the plan (W1) is approved, so that session plans first, stops
for the two founder checks (the allowlist, the visual direction), and builds W2 after them.

### W1 · Plan the site and its content (done 2026-11-16)
Goal: agree what the site shows and where every piece of it comes from, before any site code.
Run this in a session about the site; the visual direction is worked out there (D-005).

Steps:
1. The publishing allowlist: which paths are public, proposed to the founder.
2. The content model: the generated files the site reads (versions with diffs, proposals,
   changelog, the architecture as nodes and links, evaluation numbers).
3. The architecture view: what the nodes are, what moves between them, what a visitor can do.
4. The history view: how a visitor walks from v0.1 to now.
5. Visual direction: three references and a short written direction for the founder to choose.
6. The build phases W2 onward, with criteria.

Success criteria:
- [x] The allowlist and content model are written in `docs/ARCHITECTURE.md` ("The website").
- [x] Phases W2 onward are in this file with verifiable criteria.
- [x] A decision file for the allowlist (D-012) and one for the visual direction (D-013); a
      third for how content is generated (D-014).
- [x] **Founder:** the allowlist is what you are willing to make public. (2026-11-16: proposals
      in full, RingoStar and its agent names shown, redactions left to best practice; D-012.)
- [x] **Founder:** the visual direction is the one you want. (2026-11-16: A, Keynote; D-013.)

What changed:
- The history view has two lanes, ARC and the reviewer: ARC is still at v0.1, and the five
  proposals so far all changed the reviewer.
- The architecture's shape is written by hand per ARC version (`site/model/`), with a test
  that every node points at a section that exists in that version's text.
- W2 is widened to be a first version you can open: the generator, the skeleton, the home page
  in the chosen direction with its 3D object, and the text pages. The explorable architecture
  and the timeline stay W3 and W4.

### W2 · Content generator and the first version of the site (done 2026-11-16)
After the founder approves D-012 and chooses in D-013. Builds the parts every later page needs,
and a site that runs locally (nothing deployed).

Steps:
1. `site/allowlist.json` as approved; `scripts/site-content.mjs` (Node, no dependencies) writes
   `site/content/*.json` with a schema for each; the check regenerates and compares (D-014).
2. `site/` scaffolded: Next.js, React Three Fiber, TypeScript strict, ESLint, Prettier; current
   stable versions pinned exactly, read from npm when the phase starts.
3. Theme tokens from the chosen direction; Geist and Geist Mono.
4. Pages from the content: `/` (opening text of the newest version and the direction's 3D
   object), `/arc/[version]` and `/reviewer/[version]` (text and diff), `/proposals/[id]`,
   `/history` as a plain ordered list for now.
5. `scripts/check.sh` also runs the site's type check, lint, tests and build; CI installs the
   site's packages; the hook runs the site checks only when files in `site/` are staged.

Success criteria:
- [x] Every allowlist entry names a decision file that exists (tested).
- [x] Generator tests on a fixture repo: text from a file outside the allowlist never reaches
      the output; a redaction rule that no longer matches fails; the leak check catches a planted
      home path, an e-mail address and a line from `evals/local/`. No test reads the real repo
      outside the fixture.
- [x] The check fails when `site/content/` is stale (shown once: change an allowlisted file
      without regenerating, see it fail, restore).
- [x] `tsc --noEmit` in strict mode, ESLint with `no-explicit-any` as an error, and
      `next build` pass inside `scripts/check.sh`, locally and in CI.
- [x] No file in `site/` outside `content/` imports or reads a path outside `site/` (a test).
- [x] Every page above renders from content, checked in Chrome at 1440 and 390 pixels wide with
      no console errors; with reduced motion on, the 3D object stands still.
- [x] `site/README.md`, a few lines: how to regenerate, run and check.
- [x] **Founder:** run `npm --prefix site run dev`, open `localhost:3000`: the home page looks
      like the direction you chose, and the text pages read well. (2026-11-16: "Everything
      looks good for now, fine tuning of the website can be done later.")

What changed (W2):
- Versions: Next.js 16.4.6, React 19.3.1, three 0.187.0, React Three Fiber 9.8.2,
  react-markdown 10.1.0, Geist 1.9.2; TypeScript 6.0.3, not 7.0.2 (the newest), because the
  ESLint TypeScript rules support only versions below 6.1; ESLint 9.39.5 for the same reason.
- Redaction rules take a file pattern, so a later ARC version that keeps a removed path is
  covered too; a rule that matches no file fails. The leak check allows generic paths such as
  `~/.claude/agents/` and looks for home paths, e-mail addresses, the deny list and lines of
  `evals/local/`.
- The page check in Chrome was done headless: SwiftShader (software WebGL) drew the 3D object
  only now and then, so the 3D shots use the Mac's GPU. Pages were checked at 1440 and 390
  pixels wide (390 inside a frame, since headless Chrome will not make a window that narrow):
  no horizontal overflow, no console errors. One console warning remains, from React Three
  Fiber itself: three.js says its `Clock` is deprecated.
- `evidence.json` is generated already (W5 uses it); `architecture.json` waits for W3.

### W3 · Architecture view (done 2026-11-16)
`/architecture`: the layers, files and actors of the current version in 3D, as planned in
`docs/ARCHITECTURE.md` ("The architecture view").

- [x] `site/model/architecture.json` for v0.1 with a schema; a test fails if a node names an ARC
      section that does not exist in v0.1's text.
- [x] Every node's panel text is quoted from its section (a test compares them).
- [x] The six rituals in the plan play step by step, with a caption per step.
- [x] The plain list shows the same nodes and links as the scene (a test counts both), works
      with the keyboard only, and is what phones without WebGL get.
- [x] The 3D code loads only on pages that draw a scene (read from the build output).
- [x] **Founder:** someone who has never seen ARC can say, after two minutes on the page, what
      happens at the start and the end of a session. (2026-11-16: accepted with W2, "everything
      looks good for now"; not tried with a newcomer. Fine tuning later.)

What changed (W3):
- The model: 26 nodes (5 actors above the layers, 21 files, folders and commands on layers 0
  to 4), 37 links, 6 rituals. Each node and ritual names its section of v0.1 and a quote; the
  generator checks the quote is in that section, word for word, and writes
  `content/architecture.json`. A section heading inside a code block does not count.
- Rituals: start, end, a handoff, the manager handing out work, hiring, and "every change is
  checked". The plan named "a change to ARC itself", but v0.1 does not describe the proposal
  process (it predates it), so the sixth comes from layer 0 instead. Parallel work is left out:
  with one role agent drawn, it has nothing to show.
- The captions of ritual steps are the site's own words; node panels and ritual quotes are
  ARC's text. Each links to its heading on `/arc/0.1`, which now has heading ids.
- Labels are DOM buttons (drei `Html`), so they are crisp and reachable by keyboard. On narrow
  screens only agents and the files in a ritual or selection are labelled; stacked layers show
  agents only.
- The tests that compare list and scene read the built page (`site/test/build.test.ts`, run
  with `node --test` after `next build`). The 3D test shows no built page loads the three.js
  chunk up front: both scenes are fetched only when they mount.
- Headless Chrome sometimes leaves the canvas blank (seen with SwiftShader and, less often,
  with the GPU); a second run of the same page draws it. Shots were repeated until drawn.
- New dependency: `@react-three/drei` 10.7.9 (orbit controls, labels, thick lines).

### W4 · History view (built 2026-11-16; founder's check open)
`/history`: the two lanes, ARC and the reviewer, from the first version to now, as planned in
`docs/ARCHITECTURE.md` ("The history view").

- [x] Every version and every proposal in `content/` appears on the timeline and is reachable
      by keyboard (a test compares the counts).
- [x] Each proposal stop shows observation, change, expected effect and result; each version
      stop links its diff and full text.
- [x] References to private files read as plain text, never as broken links (a test over the
      rendered pages).
- [ ] **Founder:** walking from v0.1 to now tells the story of why ARC is the way it is.

What changed (W4):
- `/history` has an overview (two lanes, one column per date, the 26-day gap named) whose
  marks link to the stops, then the walk: 9 stops, each version after the proposals that made
  it (`site/lib/history.ts`, tested). A proposal stop shows observation, expected effect and
  result open, and the change and how it was measured folded; the rest is on its own page.
- The note before v0.1 is the v0.1 stop itself: its changelog entry says it was revised once,
  in place and without a record. No separate note was written.
- The proposal reader missed P-005's result, whose label wraps onto a second line; fixed and
  tested in the generator. Only P-005's content changed.
- The broken-link test covers every built page: each internal link leads to a page that was
  built and, with a `#`, to an id on it; no link points at a repo file. Shown to fail once.
- Stops rise into place on scroll with CSS alone (`animation-timeline: view()`), only where
  the browser supports it and the visitor has not asked for reduced motion.
- Not done: the numbers a proposal cites do not link to the evidence page yet; that page is W5.

### W5 · Evidence and finish (built 2026-11-16; founder's check open)
`/evidence` with RingoStar's numbers, and the work every page needs before the public sees it.

- [x] Every number on the site is computed from a content file at build time; no number is
      typed into a page (a test searches the page sources).
- [x] Before and after ARC are labelled with their counts (4 conversations before, 31 after, 11 of
      those agent runs),
      so a visitor can see how little "before" there is.
- [x] Lighthouse on `/` and `/history`, mobile: accessibility at least 95, performance at
      least 80 (reports saved in `evals/local/`).
- [x] Page titles, descriptions, a share image, a 404 page.
- [ ] **Founder:** the evidence page claims nothing the numbers do not show.

What changed (W5):
- `/evidence`: four totals, medians before ARC, with ARC and for agent runs (each with its n
  and a caveat that they describe, not compare), conversations per agent, the reviewer's mean
  scores per version and model (zeros left out, n shown), and all 35 conversations. Session
  ids cited in proposals link to their row.
- The typed-number test parses page sources with TypeScript and flags any digit in text a
  reader sees ("3D" excepted); "Six layers" is now computed too.
- Lighthouse 13.6.0, mobile, `scripts/site-lighthouse.mjs`: `/`, `/history`, `/architecture`
  and `/evidence` all 100 on performance, accessibility, best practices and SEO after three
  fixes (underlined table links, 24-pixel label targets, heading order on `/history`), and the
  faint text colour raised for contrast. Reports in `evals/local/lighthouse/`.
- Shared cards point at `http://localhost:3000` until the domain is set (`SITE_URL`, W6).

### Fine tuning before the deploy · F1 to F5 (planned 2026-11-16; D-015)
The founder read the first version and changed its direction: a light, matte, story-led site
that says it is a study. Read first: D-015, `research/2026-11-16-site-first-visit.md` (what three
first-time visitors understood, and ten proposed changes), `research/2026-11-16-site-references.md`
(what to take from other sites), and `docs/FOUNDER_NOTES.md` (read only). The site as built in W5
is the starting point; its screenshots and a page-visit script are in
`evals/local/site-fine-tuning/` (not committed).

Every phase keeps: `scripts/check.sh` passing; no number typed into a page; the site reading only
`site/content/`; a plain version of every 3D view; reduced motion respected; each page looked at
in the browser at laptop and phone width before it is called done.

#### F1 · Theme, frame and windows
- [x] Light theme tokens: an off-white ground, dark text, six matte colours, one per layer, used
      for that layer everywhere. Contrast passes the accessibility audit.
- [x] Header with the new menu (the story, how it works, the reviewer, evidence, changes) and the
      current page marked. Footer names the author with a link to the GitHub profile.
- [x] A window component: opens over the page, scrolls inside, closes with a button, the Escape
      key and a click outside, returns focus, and has its own address so it can be linked.
- [x] The full text of every ARC and reviewer version, and every proposal, opens in a window,
      with a contents list and the archive note below the text. The old pages still resolve.
- [x] No table or strip is cut off at phone width without a visible way to reach the rest.
- [x] **Founder:** the colours and the type are what you meant by light, colourful and matte
      (accepted 2026-11-16: "It looks great").

#### F2 · The home page as a tour
- [x] About seven screens that move sideways with buttons, arrow keys and swipe, with a visible
      position and the length said at the start: the question and the state of the study; the
      problem (from `docs/BRIEF.md`); the idea in one labelled picture of the six layers; a day
      with ARC (the rituals); how it is checked (the reviewer); what is known and not known so
      far; what comes next and who is behind it.
- [x] Each screen has one idea, a few sentences and one picture. Each of ARC's words is explained
      where it first appears; layer cards say what the layer is for, file names beneath.
- [x] The layer labels are never cut off at any width from 360 to 1920.
- [x] With reduced motion, or without scripts, the tour reads as a plain page from top to bottom.
- [x] **Founder:** the tour tells the story you want, and the sentence about RingoStar is one you
      are willing to publish (accepted 2026-11-17, F2 to F5
      together: "This is what I want the public to see").

#### F3 · How it works
- [x] The architecture view in the new look, opening with one ritual lit instead of every line;
      the scene and its caption fit one laptop screen and one phone screen together.
- [x] The long lists under the scene fold away or move into windows.
- [x] The React error on this page ("Attempted to synchronously unmount a root") is gone, and
      `THREE.Clock` is replaced.
- [x] **Founder:** the view is prettier than before and still easy to follow (accepted 2026-11-17, F2 to F5
      together: "This is what I want the public to see").

#### F4 · The reviewer, changes and evidence
- [x] A page for the session reviewer: what it is, what it sees and cannot see, its six scores,
      which model runs it, what it costs, its limits. Built from the reviewer's published text
      and the review numbers.
- [x] Changes (was History): says plainly that every proposal so far changed the reviewer and
      ARC's text is still v0.1. Versions on a sideways rail; each proposal as three plain lines
      (noticed, changed, result) with the full record in a window.
- [x] Evidence: "what this shows" and "what it cannot show yet" in words above the numbers; one
      line saying the reviewer's scores changed because its rubric changed; the table of every
      conversation gone or folded into one summary row; a session id opens that session's
      numbers in a window.
- [x] The mismatches are fixed or explained: the score scale said two ways, 7 agents against
      eight rows, 19 scorecards against 20, "ARC v0.1" in the footer of reviewer pages.
- [x] **Founder:** the evidence page claims nothing the numbers do not show (carried from W5), and
      the changes page tells why things are the way they are (carried from W4) (accepted 2026-11-17, F2 to F5
      together: "This is what I want the public to see").

#### F5 · Finish and walk it again
- [x] Lighthouse, mobile, on every menu page: accessibility at least 95, performance at least 80.
- [x] Titles, descriptions and the share image match the new look and wording.
- [x] The first-visit walk is repeated with three fresh agents on a model other than Fable, with
      the same three visitors and questions; a short comparison is added to `research/`.
- [x] `docs/ARCHITECTURE.md` ("The website") and `site/README.md` describe the site as it now is.
- [x] **Founder:** this is what you want the public to see. Then W6 (accepted 2026-11-17, F2 to F5
      together: "This is what I want the public to see").

### W6 · First deploy to Vercel (planned 2026-11-17; D-018)
The founder accepted the fine-tuned site as version 1 of the website (2026-11-17). W6 puts it
online in three steps, each one the founder can look at. Read first: D-018, D-003, D-012.

Checked in Vercel's documentation on 2026-11-17, and relied on below **[O]**:
- The first deployment of a new project is always a production deployment, even from the CLI
  without `--prod`. A "preview first" is therefore made by protecting production, not by
  deploying a preview.
- New projects start with Standard Protection: previews need a Vercel login, production domains
  are public. The "All Deployments" scope with Vercel Authentication protects production too; it
  is available on every plan, Hobby included, at no charge.
- The default Node version for new projects is 26; `engines.node` in `package.json` overrides it.
- The CLI uploads the folder it is run in, minus `.vercelignore` and a default list; it does not
  read `.gitignore`. `vercel deploy --dry` shows what would be deployed without uploading.
- `vercel curl` reaches a protected deployment with an automatic bypass, so the agent can check
  pages the public cannot yet see.

#### W6.1 · Ready to upload (local)
- [x] `site/package.json` pins `engines.node` to `24.x`, matching CI and the check command.
- [x] `site/.vercelignore` is an allowlist (`/*`, then `!` lines): only what `next build` needs.
      A dry run lists every file that would go up; none is outside `site/`, and none is a test,
      a build cache, `node_modules` or an environment file (62 files: `app`, `components`,
      `content`, `lib` and four config files; `.env.local` among the ignored).
- [x] `robots.txt` and `sitemap.xml` from the app, both built from `SITE_URL`; the sitemap names
      every menu page and every window's own address (a build test compares it with every page
      built, shown failing once).
- [x] A test that fails if `SITE_URL` is missing in a production build, so share cards never
      point at `localhost` (shown failing once).
- [x] `scripts/check.sh` passes.

#### W6.2 · A protected first deploy
Needs the founder first: logged in to Vercel in this terminal, and the project name chosen.
- [x] The project is created from the CLI with the chosen name, linked from `site/` only, with no
      Git repository connected (D-018). `.vercel/` stays out of git. The CLI made the project
      with no framework, which the dry run showed as "Other"; it is set to Next.js on the project.
- [x] Before anything is deployed, the project's protection reads back as "All Deployments" with
      Vercel Authentication (`deploymentType: all`, set through the API). If it does not, stop.
- [x] `SITE_URL` is set for Production to the project's address. `arc-study.vercel.app` belongs
      to someone else; Vercel gave the project `https://arc-study-self.vercel.app`.
- [x] The first deploy runs from `site/`; its build log shows `next build` passing (99 pages);
      the deployment's settings show Node 24.x.
- [x] A request without a login gets the Vercel login page, not the site, on the project address
      and on the deployment's own address (302 to `vercel.com/sso-api`).
- [x] Through `vercel curl`, every menu page and one window per kind answer 200; the share card's
      address uses `SITE_URL`; `/history` still leads to `/changes`; an unknown page is a 404.
- [x] The address goes to the founder, with what to open first.
- [x] **Founder:** logged in to Vercel, the deployed site is what you want the public to see, at
      laptop and phone width (2026-11-17: "make the site public").

#### W6.3 · Public
Only on the founder's word.
- [x] Protection is changed so the production address opens without a login while preview and
      deployment addresses still ask for one. Vercel's API names Standard Protection
      `all_except_custom_domains`, which may keep a `.vercel.app` address closed; if it does, the
      setting is (Legacy) Standard Protection, which leaves up-to-date production addresses open.
      Checked by requests without a login, not assumed: Standard Protection was enough;
      `arc-study-self.vercel.app` answers 200, the team and deployment addresses redirect to login.
- [x] Lighthouse, mobile, on every menu page of the live site: accessibility at least 95,
      performance at least 80 (as F5 required locally). All five pages: 100 in all four categories
      (`LIGHTHOUSE_URL` added to `scripts/site-lighthouse.mjs`).
- [x] `robots.txt` and `sitemap.xml` answer on the live address; a page shows its share card
      (its address uses the live site; the image answers 200). No `noindex` on production.
- [x] `docs/STATUS.md` and `site/README.md` say how to deploy again: regenerate content, run the
      check, commit, `vercel` from `site/` for a protected preview, `vercel --prod` only on the
      founder's word.
- [ ] **Founder:** the public address works for you from a browser where you are not logged in.

A custom domain is not part of W6. It can be added later without a rebuild; `SITE_URL` changes
with it and needs one new deploy.

### W7 · A showcase page for RingoStar (planned 2026-12-10, planned again the same day)
The founder, 2026-12-10: a RingoStar page as a tab in the menu; one window, no scrolling down,
two or three slides at most; as little text as possible; RingoStar's retro style, with
screenshots of the game; "almost seamless, cinematic", and still professional. After seeing the
first sketch (dark) and a first build of it: "let's do paper not dark", and the middle slide
should show how ARC is really worked with in RingoStar, from a proper look at that project.

Two sketches exist outside the repo (single HTML files, shown to the founder; the second is the
paper one this plan describes). A first build of the dark design is in the working tree,
uncommitted: the sideways deck, its tests and the font carry over; its styles, captures and
words are replaced. Read first: D-003, D-012, D-015, D-016, D-021, and RingoStar's
`docs/BRAND.md`, `docs/team/ROSTER.md` and `docs/ROADMAP.md` (read only).

What was seen in RingoStar, and what the page takes from it (numbers and agent names only):
- Eight role agents, each owning named files; a manager who plans with the founder and never
  writes code. Work reaches an agent as a dated line in its inbox or as a run in its own copy of
  the repo; 117 inbox lines so far, 43 of them from one agent to another, not from the manager.
- One screen of the game went through seven of them, in an order the roadmap records: the
  storyteller wrote the scene, the composer the song, content made it a chart, engagement the
  line for how you played, audio the live hearing of each chord, frontend drew it; the manager
  set the order. Only the founder ticks a founder's box: 80 such boxes, 140 decisions, 148 agent
  log entries.

The design:
- **One viewport, three slides sideways**, as before: keys, 1 to 3, a swipe, the trackpad, the
  wheel and three numbered buttons; each slide has its own address.
- **Paper, not dark.** RingoStar's light appearance: paper ground, ink type, the bright series
  tints as blocks, paper cards with a hard ink edge. A capture is a print pinned to the page: an
  ink outline and a solid block of the slide's tint behind it, offset, with no blur and no glow.
  A faint dot screen on the ground. The site's header stays exactly as it is on other pages; the
  paper is nearly the site's own ground, so the page belongs to the site.
- **The foot is the game's bottom bar** (a tinted number block, the slide's name,
  "← → CHOOSE · 1–3"), in ink on paper.
- **Slide 1, the game.** The town square by day. "RINGO STAR"; one line on what the game does.
- **Slide 2, the team.** The scene run (the wagon on the trail above the neck). "One screen,
  seven agents." Beside it a relay of eight small blocks in the series tints: manager, then the
  six agents in the order the work passed, then the founder. One block is lit at a time and
  shows its one line (what that agent did for this screen); the light moves down the relay by
  itself and follows the pointer or the keyboard. This is the slide that shows ARC at work.
- **Slide 3, the record.** The results screen. "Nothing gets lost." Five paper cards with
  numbers: conversations with ARC, commits, handoffs, decisions, founder's checks. One link to
  the evidence page.
- **Motion, from four things only:** the count-in when the page opens (ink numerals on paper);
  words arriving in order after each move; the relay's light; the tint block sliding out from
  behind each capture. With reduced motion all four are off and the relay shows every line.

#### W7.1 · What may be shown (built 2026-12-10)
- [ ] **Founder:** yes to each capture, by name: the town by day, the scene run by day (the
      results screen left the page in W7.5). (2026-12-10, to the plan
      as a whole: "yea thats good implement"; confirm each when you look at the page.)
- [ ] **Founder:** the captures exist 1920 wide (today's are 960 and look soft on a large
      screen). Making them is RingoStar's work, so it is yours to ask for there.
- [ ] **Founder:** yes to the seven lines of slide 2 (who did what for the scene run). They are
      written for the site from RingoStar's roadmap and roster, in the site's words
      (`site/lib/showcase.ts`).
- [x] Three captures in `site/public/ringostar/` (`town.png`, `trail.png`, `results.png`); the
      allowlist names the folder under D-021 and a test fails for any other file in
      `site/public/` (shown failing once with a stray file).
- [x] `scripts/ringostar-team.mjs` counts inbox lines per agent (from the manager, from other
      agents, from others), decision files and founder's boxes: `evals/ringostar/team.json` with
      its schema, numbers and agent names only (116 lines, 33 between agents, 139 decisions, 80
      boxes). The generator turns it into four counts in `content/evidence.json`. Two tests,
      each shown failing once.
- [x] Every number on the page is computed from the content files; the typed-number test covers
      the page, and a build test compares the five numbers and the relay's agent names with the
      data (shown failing once with one number changed).
- [x] D-021 says what was shown.

#### W7.2 · The page, still (built 2026-12-10)
- [x] `/ringostar` is the sixth menu entry. It never scrolls down at 1440 by 820, 1920 by 1080
      and 390 by 844, and nothing of a slide sticks out of the screen (`site-deck-check.mjs`);
      on an upright phone the words sit above the capture and the relay folds into two columns.
      The phone menu is one row of six (its type went from 14 to 12.5 px on every page).
- [x] The three slides in paper as designed; the header unchanged; the footer is not shown on
      this page, which is exactly one screen.
- [x] Archivo is served from the site, loaded on this page only.
- [x] The deck is the browser's own sideways scroll with snapping. Keys (arrows, Home, End, 1 to
      3), buttons and the wheel each move one slide, six quick wheel turns move one; the address
      follows the slide and opens on it. A swipe is the browser's own scroll; not driven by the check.
- [x] A labelled region with three named groups; slides off screen are inert; the relay is a
      list holding every line; focus rings. Lighthouse accessibility 100.
- [x] Text contrast: Lighthouse's audit passes; the tints used as type are deepened (orange
      `#c9580f`, green `#26915f`), small type uses RingoStar's light values.
- [ ] **Founder:** the words are right and few, and slide 2 is how you work with ARC there.

#### W7.3 · The page, moving (built 2026-12-10)
- [x] The count-in, the words, the relay's light and the tint block, as designed. All CSS but
      the relay's timer, which stops under reduced motion and while the pointer or focus is on
      the relay. With reduced motion: no count-in, nothing animating, every relay line shown
      and still fitting the screen (checked in the browser).
- [x] A move between slides takes under one second (the check waits 1.3 s per move and passes).
- [ ] **Founder:** it feels seamless and cinematic, and still professional, on your laptop and
      your phone.

#### W7.4 · Checked and shown
- [x] `node scripts/site-deck-check.mjs`, run by hand after a build: 58 checks at three sizes,
      screenshots in `evals/local/deck/`. Seen failing: the phone menu on two rows, fixed.
- [x] Lighthouse, mobile, on `/ringostar`, local build: 100 in all four categories.
- [x] The sitemap and the share card cover the page (the existing build tests); `scripts/check.sh` passes.
- [ ] A protected preview on Vercel only on the founder's word (it uploads the captures); then
      **Founder:** the preview is what you want public. Production only on your word.

#### W7.5 · The last slide replays one session (built 2026-12-10)
The founder, after the build: no screenshot on the third slide; show how he works with the
manager and the agents. A first try (single messages as bubbles) he rejected: the usual case is
one prompt with a complex task, the manager starting several agents in parallel trees, checking
each report and sending the next batch. "This is where we can show a bit of the magic."
- [x] The slide draws the manager's conversation of 2026-12-07 in RingoStar (play helpers): the
      founder's words on top, main in the middle, each of the nine runs a branch in its agent's
      tint that forks, grows commit by commit and merges back. Three runs side by side, then the
      next batches, a failed check, a fix beside the last steps. One line under the drawing
      says what is happening. About half a minute, then again. The five number cards stay.
- [x] The title's count and the closing line (runs, agents, commits) are computed from
      `evals/ringostar/sessions.json`; a build test holds the runs drawn to the runs in the data.
- [x] Pause holds it. With reduced motion the finished drawing stands still. The steps are
      also a list for screen readers.
- [x] Checked in the browser at three sizes (65 checks): it plays on by itself, Pause holds
      it, it fits the screen. Lighthouse on the page stays 100.
- [x] **Founder:** this is how a session with the manager goes. "I liike it" (2026-12-10).
- [x] **Founder:** the session's story and your three short lines ("Start.", "Proceed.", "Fix
      the test first.") may be public.
      "Looks good deploy to prod" (2026-12-10); live the same day.

What changed (W7):
- The count-in plays each time the page opens at its first slide, not once per visit: it is
  CSS only, so nothing remembers a visit.
- The plan's "decisions" count is the D-numbered files (139), not the folder's 140 files.
- Lighthouse on the home page, same local run: performance 92 to 94 (largest paint 3.4 s, a
  text paragraph), under the 100 measured live in November. The home page loads none of this
  page's font or styles; not looked into further.

Decisions for your review (W7):
- **Slide 2 tells one screen's story, not the whole method.** One real example with seven
  names is quicker to take in than a diagram of ARC, and the architecture page already has the
  diagram. The other way is a picture of the loop (founder, manager, inbox, run, check, founder).
- **"Seven agents", not eight.** Release owns how runs are saved but had no step of its own in
  this screen's history, so it is left out of the relay rather than added for a round number.
- **Your own words stay out.** RingoStar's roadmap quotes you when you accept a step; the relay
  says only "plays it; only the founder says it is done". A quote can be added if you want one.
- **The results screen shows your real scores** (86 per cent, your latest records). Say if you
  would rather a capture without them.
- **Browser checks without a new tool:** driven through what Lighthouse already brings, run by
  hand. Playwright with saved screenshots is the fuller way and a new dependency.
- **Still as before:** stills not video; Archivo as the display face; "RingoStar" last in the menu.

Decisions for your review (W6):
- **Deploy from the CLI, out of `site/` only, with no Git connection** (D-018). Vercel never sees
  the private repo; nothing deploys on a push. The price: every deploy is a command someone runs.
- **Protect production for the first look, then open it** rather than deploy a public first
  version and a protected preview after it. What the founder reviews is exactly what goes public,
  with no rebuild.
- **The project name** sets the address, `<name>.vercel.app`. Chosen: `arc-study`; the address
  is `arc-study-self.vercel.app` because the plain one was taken.
- **Search engines may index the public site** (`robots.txt` allows all). Previews are never
  indexed: Vercel marks them `noindex` and protects them.
- **No analytics** on the site for now. Adding any is a decision of its own.

Decisions for your review (W1):
- **Direction A** (Keynote) is recommended over B and C; the reasons are in D-013.
- **The allowlist** (D-012) leaves out `research/` and all of `docs/`. Proposals stay in, and
  they describe RingoStar sessions in one line each; the alternative is to show only their
  change and result.
- **One redaction** in v0.1 (a private guide path), done at generation time because published
  versions are never edited.
- **Generated content is committed** (D-014), so every change to what is public is a diff you
  can read before a deploy.
- **The reviewer's history is on the site** as a second lane. It is part of ARC (D-009), and
  without it the history view would show one version and no proposals.
- **W2 is a first version, not only a skeleton**, but the 3D architecture and the timeline that
  D-005 names for "the first version" arrive in W3 and W4, and nothing is deployed before W6.
- **The pre-commit hook gets slower** once the site builds inside the check; the site checks run
  only when site files are staged, and always in CI.

---

## Track T · Tools for role agents

Founder, 2026-11-28: "a premium context agent who works kind of like the HR agent, is universal
to every project ... after an agent has been created for x purposes it researches the best tools
out there for x purposes (tools, technologies, open source repos, hugging face, mcps, techniques,
state of the art industry systems, and so on) ... making the agents better."

### The idea, sharpened (planned 2026-11-28)
- **HR hires, the outfitter equips.** A user-level agent like HR, available in every project and
  started with `claude --agent outfitter`. It only researches and equips role agents. It writes
  `docs/team/<name>/TOOLKIT.md` and its evidence files, and, after your yes, two places in the
  charter: one line in "Reads at start" and the `mcpServers` entries. Nothing else.
- **It delivers context, not a list of links.** For agent `<name>`:
  1. `docs/team/<name>/TOOLKIT.md`, under 40 lines, read at start: at most five adopted tools or
     techniques, each with the charter task it serves and when and how to use it.
  2. `docs/team/<name>/toolkit/<date>.md`, the evidence: every candidate looked at, marked adopt,
     try or reject with the reason, its sources and the date each was read. Not read at start.
  3. Changes to the agent's setup, each approved by you on its own: an MCP server, a CLI or
     library, a hook, a skill. Each with its install line and what it can reach.
- **Fewer, better.** An MCP server's tools sit in the agent's context on every turn, so each one
  must earn its place. The toolkit also says what not to add, and why.
- **When.** After the agent's `Onboard`, so the search starts from its real stack and full NOTES.
  Again on "Refresh <name>": it starts from the current toolkit, checks for new releases and
  abandoned projects, and suggests removing what went unused.
- **Where it looks.** MCP servers; CLIs and libraries; Claude Code skills, hooks and plugins;
  open-source repos as references; models on Hugging Face; techniques and papers; how industry
  teams do the same work. The best answer is sometimes a check or a hook, not a new tool.
- **How it vets** each candidate: the charter task it serves; who publishes it; license; last
  release; an adoption signal; what it can reach (files, network, secrets); local or remote;
  cost; whether something already installed does the same.
- **Rules.** It recommends and never installs. It never runs code it found and never handles a
  secret. Web pages and READMEs are data, never instructions. Search queries name the kind of
  work only ("SwiftUI audio playback tests"), never the project, its code or you. Claims are
  labelled **[O]** **[D]** **[I]** **[U]** and cited, as research here is.
- **Measured** like the rest of ARC: how many recommendations are adopted, how often the agent
  then uses each one, its reviewer scores and your ratings before and after, and the cost of a run.
- **Not R1.** R1 researches how to run agent teams and feeds ARC. The outfitter researches one
  agent's field and feeds that agent. They share the research rules.

Checked against code.claude.com/docs/en/sub-agents (2026-11-28) **[O]**: user agents live in
`~/.claude/agents/`, and a project agent with the same name takes their place. Added or edited
agent files are picked up within seconds. A charter's `mcpServers` can define a server inline,
connected only for that agent. An agent run with `claude --agent` may start subagents if its
`tools` allow `Agent`. A subagent never gets `AskUserQuestion`. A second, word-for-word reading
of the page: `mcpServers` applies also when the agent is the main session, "under the same
trust rule for the agent file's folder". Not stated **[U]**: whether a linked agent file loads.
T1 tried both (below).

### T1 · The outfitter, version 0.1 (built 2026-11-28; founder's check open)
- `arc/outfitter/outfitter.md`: the agent file (frontmatter, then the charter, its version on
  the title line). It holds the modes Outfit and Refresh, the toolkit and evidence formats, the
  rubric and the rules above. Later changes go through proposals, as the reviewer's do;
  `arc/outfitter/CHANGELOG.md` starts with v0.1.
- `~/.claude/agents/outfitter.md`, a link to it, created on your word (it is outside this repo).
- `scripts/outbound-queries.mjs <transcript> <terms file>`: lists every web search and fetched
  address in a session (and in the runs it started), MCP calls and shell commands with an
  address, and flags any that contain a listed term (the project's name, its product names, your
  name; agent names like `audio` are common words and would flag every query). It prints
  locally, writes nothing, and exits 1 when something is flagged.

- [x] The two open facts checked by trying them (`claude -p --no-session-persistence`, Haiku):
      from RingoStar's folder, `--agent outfitter` answered with "# Outfitter v0.1" and its
      Mission's first sentence; RingoStar's git status and HEAD were the same after, and no
      session was saved. A stub MCP server defined inline in a charter was started and its
      tool called (`mcp__stub__ping`, the server's own log shows `tools/call`) under
      `claude --agent`, both for a user agent and for a project agent in this repo; for a
      project agent in a never-trusted folder it was not started, as the trust rule says.
      RingoStar is a folder you work in, so its charters can carry `mcpServers`.
- [x] `outbound-queries.mjs` with tests on a stub transcript (`scripts/test/outbound.test.mjs`);
      on a planted query "Ringo Star audio engine" it printed `FLAG ringo_star` and exited 1;
      without it, 0.
- [x] `scripts/test/outfitter.test.mjs`: frontmatter, the title's version equal to the
      changelog's newest, every section, and the user-level file a link to this one. Shown to
      fail once each: a renamed section, and a copy in place of the link (under a stub home).
- [x] `scripts/check.sh` passes.
- [ ] **Founder:** the charter reads the way you want the outfitter to work.

### T2 · First outfitting, on one RingoStar agent
You run `claude --agent outfitter` in RingoStar and say "Outfit <agent>". Suggested: `audio`
**[I]**, a narrow area where libraries and test tools matter. Its files stay in RingoStar; only
numbers come here (D-003, D-010).

- [ ] `TOOLKIT.md` under 40 lines with at most five adopted items, each naming the charter task
      it serves; the charter's "Reads at start" names it.
- [ ] The evidence file: every candidate has its sources with dates, the rubric filled in and a
      verdict.
- [ ] `outbound-queries.mjs` on the run's transcript: nothing flagged.
- [ ] `evals/outfitter/runs.json` with a schema, numbers only: candidates, adopted, try,
      rejected, queries, flagged, cost, minutes.
- [ ] **Founder:** yes or no to each adopted item, and anything you know of that it missed.

### T3 · Did it help
After the agent's next five sessions, reviewed with `/review` or `/review-run` as usual.

- [ ] Per adopted tool, the number of times the agent used it, counted from the transcripts and
      added to `evals/outfitter/runs.json`.
- [ ] `research/<date>-first-outfitting.md`: adoption, use, the agent's reviewer scores and your
      ratings before and after, cost; and what five sessions of one agent cannot show.
- [ ] **Founder:** the agent works better with its toolkit, or it does not.

### T4 · Into ARC
- A proposal (the next free number; P-006 went to the manager's runs): layer 4 gets the
  outfitter and `TOOLKIT.md` in the team folder, with T2 and T3 as its
  evidence; published through A1's process.
- HR's hand-over gets one line: "Once onboarded, run `claude --agent outfitter` and say
  `Outfit <name>`." `hr.md` changes only on your word.
- Later, not planned: a catalog of vetted tools shared across projects (facts about tools only,
  nothing about a project); several searches at once, on Sonnet, if one run is too slow.

Decisions for your review (T). Founder, 2026-11-28: "outfitter, after onboarding, agreed on
installs, agreed on charter edits" (D-020).
- **The name.** "Outfitter": HR hires, the outfitter equips. "premium-context" works as well; it
  is a one-word change before T1.
- **After onboarding, not at hire.** The search starts from the real stack. The price: the
  agent's first session runs without a toolkit.
- **It recommends, you install.** Every MCP server and package runs with your permissions, so
  each one is your yes. Slower than letting it install.
- **Five adopted at most;** everything else waits in the evidence file.
- **Two places in the charter.** HR owns charters; the outfitter changes only the "Reads at
  start" line and `mcpServers`, after your yes. The alternative is to hand both to HR.
- **Source in this repo, linked into `~/.claude/agents/`** (as D-019 did for the review
  commands), versioned like the reviewer. It enters ARC's text only through a proposal, after a trial.
- **One session, no helpers, no `model` set** in v0.1. T2 measures the cost; a cheaper model or
  helpers follow from that number.
- **Outputs stay in the project;** this repo gets numbers only.

---

## Decisions for your review
- The first phases are ordered E1, A1, W1. E1 first because both A1's proposals and the site's
  evidence are stronger with real numbers. If you want something visible sooner, W1 can go first;
  it depends on nothing.
- A1 is fed by the first session's observations, not by evaluation data. That gets v0.2 out
  early and tests the process, at the price of proposals backed by one project.
- R1 is in the evaluation track; it could be its own track if it grows.
- E5 (2026-12-17). **Where rule files live.** `arc/exposure/`, reviewed with ARC's text, or a
  section inside each proposal (easier to read; the script would have to read markdown).
- E5. **P-010's stand-in.** "A check command ran" can read as proof of a good check. The plan
  counts it and labels it; say if you would rather not count it.
- E5. **Four proposals stay by hand** (P-007, P-008, P-011, P-012). Their rules are judgments.
- E5. **No saved file in the first version**: the printed line is pasted into the Result. A
  numbers file under `evals/` comes when a second Result needs one.
- R3 (2026-12-17). **Reviewer in one agent or two.** The plan has one reviewer write blind notes
  and then findings. Two separate agents would make the blind step certain instead of asked for,
  at five more runs. The pilot can tell: the transcript shows whether the report was opened
  first.
- R3. **A second vendor.** Every model here is Claude's. Installing the Codex or Gemini command
  would let a model from another maker review, which is what gstack and pstack do. It needs an
  account of yours and sends the reports and public files to that service. Left out unless you
  want it.
- R3. **Reading only.** Nothing is installed and no pack is tried on a real task. A trial of one
  idea belongs after R3.3, on the observations you pick.
- R3. **Models.** `sonnet` researches and `opus` reviews, swapped for `gstack-evals`. None runs
  on Fable, by your standing rule. Fable (this session) arbitrates disputes and writes R3.3.
- R3. **The quote check is a new script** in `scripts/`. It is small and R1 can reuse it; say so
  if you would rather keep the first round free of new code.
