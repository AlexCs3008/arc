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
- [ ] **Founder:** the measurements match your own sense of which sessions went well. Rate the
      five sessions listed in `docs/STATUS.md`; the study has no ground truth without it.

What changed:
- Rows are saved conversations, not ARC sessions: one conversation often holds several log
  entries. The 11 agent runs the manager started are rows too, linked by `parent`.
- The 4 conversations from before ARC are included as a comparison.
- The study cannot say which measurements separate good sessions from bad; it names six
  candidates and why. The founder's rating decides.
- Data scripts are Node, not shell (D-008).

### E2 · Session reviewer, by hand
A reviewer prompt with a fixed output schema, run with `claude -p` on past transcripts (D-006).
Compare its scores with the founder's judgment on about 10 sessions before trusting it.

### E3 · Reviewer at the end of every session here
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
