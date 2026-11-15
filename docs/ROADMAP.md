# Roadmap

Three tracks. They connect in one loop: evaluation and research produce observations;
observations become proposals; approved proposals become versions; the website shows the
versions, the reasons and the evidence.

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

### E3 · Reviewer at the end of every session here
Founder, 2026-11-15: wants to review the reviewer at the end of a session, while it is fresh,
and add a few notes; asked whether this repo should have a reviewer too. The "asked and done"
score is not dropped yet: decide after more runs that include the founder's marks, from
RingoStar or another ARC project.

A `SessionEnd` hook starts the reviewer in the background, on the subscription, smaller model,
spending cap per run, guarded so it cannot start itself. Results in `evals/reviews/`.

### E4 · Reviews become proposals
A regular pass over the reviews that drafts proposals for the founder. Then other projects.

### R1 · First research run, by hand
"Research how other teams structure agent work": one cited file in `research/`, ending in
candidate proposals. Repeated weekly by hand until the prompt is stable (D-007).

### R2 · Scheduled research
The same prompt as a weekly cloud task, once the repo is pushed to GitHub.

---

## Track A · ARC versions

### A1 · First proposals and v0.2
Goal: run the proposal process end to end once, using what the first session already found.

Steps:
1. Write a proposal for each observation in `docs/STATUS.md` ("Observations waiting for a
   proposal") that the founder wants pursued, in the format in `docs/PROCESS.md`.
2. The founder approves or rejects each one.
3. Publish v0.2 from the approved ones.

Success criteria:
- [ ] Each proposal cites evidence a reader can open, and names how its effect will be measured.
- [ ] `arc/versions/v0.2.md`, its checksum and a changelog entry exist; the check command passes.
- [ ] Every proposal has a final status; rejected ones are kept.
- [ ] A written note of the changes the founder must make outside this repo for v0.2 to be in
      use (the old `ARC.md`, the HR agent).
- [ ] **Founder:** each approved change reads the way you want ARC to read.

### A2 · Projects know their version
Founder, 2026-11-15: putting ARC onto a new or existing project should have a specified guide
or workflow. A second project is planned and would be the first test of it.

A way for a project to say which ARC version it runs, and to see what changed since.

### A3 · Measured effects
Each applied proposal gets a follow-up line: did the expected effect show up.

---

## Track W · Website

### W1 · Plan the site and its content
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
- [ ] The allowlist and content model are written in `docs/ARCHITECTURE.md`.
- [ ] Phases W2 onward are in this file with verifiable criteria.
- [ ] A decision file for the allowlist and one for the visual direction.
- [ ] **Founder:** the allowlist is what you are willing to make public.
- [ ] **Founder:** the visual direction is the one you want.

### W2 · Content generator and site skeleton
`site/` scaffolded (Next.js, React Three Fiber, TypeScript); a generator turns the allowlisted
files into the content files, with tests proving nothing outside the allowlist gets through.

### W3 · Architecture view
### W4 · History view
### W5 · First deploy to Vercel
On the founder's word.

---

## Decisions for your review
- The first phases are ordered E1, A1, W1. E1 first because both A1's proposals and the site's
  evidence are stronger with real numbers. If you want something visible sooner, W1 can go first;
  it depends on nothing.
- A1 is fed by the first session's observations, not by evaluation data. That gets v0.2 out
  early and tests the process, at the price of proposals backed by one project.
- R1 is in the evaluation track; it could be its own track if it grows.
