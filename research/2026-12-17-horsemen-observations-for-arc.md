# The four horsemen: observations for ARC

2026-12-17 · Research · the synthesis of phase R3 · written by Fable in the founder's session,
from the five reviewed reports of the same date. It was not reviewed by another model.

| Report | Subject | Written by, reviewed by |
|---|---|---|
| `2026-12-17-horsemen-gstack-evals.md` | How gstack measures its skills | opus, sonnet |
| `2026-12-17-horsemen-gstack-pack.md` | How gstack is built and enforces a process | sonnet, opus |
| `2026-12-17-horsemen-pstack.md` | Lauren Tan's pstack | sonnet, opus |
| `2026-12-17-horsemen-pocock.md` | Matt Pocock's skills | sonnet, opus |
| `2026-12-17-horsemen-karpathy.md` | Karpathy's LLM Wiki; the four rules written from his post | sonnet, opus |

Labels: **[O]** observed: stated in a report (named as report and section; the quote is there)
or in this project's files · **[D]** derived · **[I]** inferred, my judgment · **[U]** unknown.
The reports are named by topic: "evals 3.3" is section 3.3 of the gstack-evals report. Every
number about another project is its author's own report. Nothing here is a proposal; section 3
says which observations could become one.

## 1. What the five reports say together

1. **Four of the five measure nothing.** [O] pstack: "nothing in the snapshot measures pstack's
   effect" (pstack 7). Pocock: no experiment, score or before-and-after number for any skill
   (pocock 7). The four rules: no evidence they change behaviour; the one number is a vendor's
   score of a description (karpathy 2). LLM Wiki: the author's own use (karpathy 4). [I] Their
   stars say they are liked. Only gstack says whether its parts work.
2. **Where it is measured, rules that shape how the agent works show no gain.** [O] In gstack's
   evals the plain model passes the planning tests, ignores skills that are only installed, and
   loses nothing measurable without the pack on everyday coding; steps were followed far more
   often and fixed no more bugs (evals 3.1). The wins are checks on finished work and one
   mechanical guard, all on one model; the one win re-run on a second model reversed (evals 3.2,
   3.3). [O] The report's reading: "a part helped only where the plain model lacked the habit it
   adds; that is a fact about the model as much as the part" (evals 3.3).
3. **ARC is mostly of the kind that showed no gain.** [O] evals 3.3 says so: ARC is rules read
   at session start that shape how the agent works. [I] This is the most important sentence of
   the study for us, and it is an inference from another project's evals on other tasks, not a
   result about ARC. What it gives ARC is a question to ask of each layer, and section 3 starts
   with the cheapest way to begin asking it.
4. **Three packs agree on one move: a rule the agent skips becomes a check.** [O] gstack moves
   skipped steps into hooks that read what happened (pack 2.5, 7.1). pstack's `correct` ranks
   fixes "architecture, types, a lint whose error names the fix, a test, docs last" and keeps a
   table of each rule with its enforcer (pstack 2). Pocock's `retro` prefers a failing check to a
   written rule (pocock 5). [O] The evidence is thinner than the agreement: one measured case,
   gstack's routing hook; its Stop gate still failed in the one eval after it (pack 2.5, 7.1);
   pstack's own behaviour rules are prose with no check (pstack 2). [I] Three authors arriving at
   the same move is a reason to try it, not proof.
5. **An interview before the work is common and unmeasured.** [O] Pocock's `grilling` (pocock 1),
   gstack's `/office-hours` (pack 1.4), rule 1 of the four rules (karpathy 2). [O] gstack's plan
   reviews have no measured gain (evals 3.1). [O] ARC's default is the reverse: make a reasonable
   choice and record it, and its background runs have nobody to ask (karpathy 4).
6. **The verifier is not the author.** [O] gstack's second-model reviewer is the part its panel
   study says earns its keep, on one model (evals 3.2). pstack: a verdict comes from an agent
   that did not write the code (pstack 4). [O] This study did the same to itself; section 4 has
   what it caught.
7. **Even the best record is not what its README says.** [O] gstack says it deletes what loses;
   its record shows one removal that met its own rule, and 65 of 67 skills with no counted result
   (evals 2, 4, 6). [I] The method is worth copying. The slogan is a warning: a rule about
   removing things is easy to state and hard to keep, here as there.

## 2. Where ARC already stands well

[I] Worth saying before the list of gaps, because the first drafts of four reports claimed ARC
lacked things it has, and the reviews corrected them.

- [O] ARC's proposals fix a pass mark and a "now" count before the look, and record "not met"
  (evals 5). gstack's quick look does no more than that, plus the decision.
- [O] ARC has labels made by a person: the founder's fairness marks. gstack's evals had none
  behind their judges as of 2026-11-25 (evals 4, 5). ARC also has labels by construction, the
  planted flaws (evals 5).
- [O] ARC's role agents have a charter, an owned area, memory and an inbox; a gstack role has
  none of the four (pack 3). ARC's task text for a run is fuller than gstack's or pstack's;
  theirs is stricter in code (pack 4, pstack 6).
- [O] ARC keeps unchecked work apart from passed work in every log entry and in the manager's
  message (pstack 6).
- [O] ARC's index and log already cover most of the LLM Wiki's two special files (karpathy 1).
- [O] ARC's sentence that tool limits cannot scope an agent to paths stands: gstack's `/freeze`
  stops the edit tools and not the shell (pack 2.2, 7.3).

## 3. Observations

Ordered by how much evidence stands behind each and how little it costs to act. Marks:
**candidate** (could be proposed now), **trial** (try once by hand and look, before any
proposal), **not for ARC** (and why), **question** (the founder's call, no evidence either way).

### Candidates

Founder, 2026-12-17: likes all four. 1 to 3 are drafted as D-022, 4 as D-023 with
`research/README.md`.

1. **A "not met" result has no consequence.** [O] All 26 proposals are "applied"; none was
   removed; P-007 missed both its marks on 2026-12-08 and is still applied (evals 5; confirmed in
   `arc/proposals/P-007-*.md`). [O] The proposal template asks for "Measured by" and nothing for
   what follows (`docs/PROCESS.md`, "Changing ARC"). [O] The fix the report offers: one line
   under "Measured by" ("If not met: revise once, then remove"), and a "Removed" heading in
   `arc/CHANGELOG.md` (evals 5, 6).
   - Touches: `docs/PROCESS.md` (this project's process, so a decision file, not an ARC
     proposal). Scope: this project. Cost: two lines. First case: P-007.
   - [I] The strongest observation in the study, because the evidence is ARC's own record and
     not another project's.
2. **Nobody checks that a rule was followed before asking whether it helped.** [O] gstack would
   not judge a skill while its procedure ran in under 80% of sessions; its first try at `/cso`
   was void for that reason (evals 1.8, 2). [O] ARC's session digests already list every tool
   call, so a script can count the sessions that read their start files or wrote their
   end-of-session files (evals 5).
   - Touches: the proposal template (one line, "Exposure: how we see the rule was followed") and
     one script over the digests. Scope: this project. Cost: small.
   - [I] Goes with 1: without it, "not met" cannot tell a rule that does not help from a rule
     nobody followed.
3. **Four questions after a null.** [O] Did it run, did the tasks fit, was the test big enough,
   does the plain model already do it (evals 1.8, 5). [I] P-007's Result already answers the
   second by hand. One line in the template makes it routine. Part of the same decision as 1.
4. **Research reports get a script check and a second reader.** See section 4. Touches:
   `docs/PROCESS.md`, the research rule. Scope: this project. [I] Candidate on this session's
   numbers, with the limits named there.

### Trials

Each was given to an agent of its own on 2026-12-17: `2026-12-17-horsemen-trials.md`. Two to
propose (5 in part, 6), three made smaller (7, 8, 11), two dropped (9, and 7's token number),
one to try by hand (10). Two statements below were corrected there: the Haiku run in 11 was
already done, and 10 does not conflict with "make a reasonable choice".

5. **Move one skipped rule into a check, and keep a table of rule and enforcer.** [O] Point 4 of
   section 1. [O] ARC already holds the idea in two places and its Layer 0 has the machinery
   (pstack 7); this project's check command already enforces size limits, the emoji rule and the
   published versions (`scripts/check.sh`). [O] `correct`'s own test: the new check must fail on
   a real past mistake (pstack 2).
   - Trial: take the review records, find one rule broken twice, write its check, show it fails
     on the past case. Then draft the table for `CODE_STANDARDS.md`: each rule, what enforces it,
     or "nothing". Look at how many rows say "nothing".
   - If it holds: a proposal for Layer 1 (`CODE_STANDARDS`) and Layer 0. Scope: every project.
6. **A memory lint.** [O] ARC has no pass that reads its memory files against each other for
   contradictions, stale claims and orphans; its snapshots can go stale without a sign
   (karpathy 1, 4). [O] ARC's "not verified" items are written and never closed
   (`research/2026-11-15-observations-for-arc.md`, items 2 and 13). [O] Nobody has measured a
   lint pass, the gist's author included (karpathy 4).
   - Trial: run it once by hand on this repo (STATUS, ARCHITECTURE, the open decisions, the
     roadmap's ticks) and count what it finds that is real.
   - If it holds: a proposal for Layer 3 and Layer 5. Scope: every project.
7. **What does ARC cost at session start?** [O] gstack counts what it loads in tokens and caps it
   in CI (pack 6). [O] ARC limits its snapshots in lines and has no token count (pack 7.3).
   - Trial: one script, one number for this repo and one for RingoStar (numbers only, D-003).
   - [I] Cheap, and point 2 of section 1 makes the number worth knowing: text that shows no gain
     still costs context in every session.
8. **A glossary.** [O] Pocock's `GLOSSARY.md` is written by the agent, term by term, during the
   interview, so that the agent uses one word where it used twenty; ARC has none (pocock 2).
   [O] This project already needed one: `CLAUDE.md` has a rule only to say that two different
   things are called ARC. [U] The saving is his claim, unmeasured (pocock 7).
   - Trial: half a page in this repo, kept for a month; look at whether sessions use it.
   - If it holds: one row in ARC's Layer 3 table. Scope: project level (a project may keep one).
9. **A Stop hook that checks the end ritual.** [O] ARC's end-of-session duties are prose and
   nothing checks them; gstack's design blocks once and fails open (pack 3, 7.3). [O] Its own
   evidence is weak: only `/review` has such a contract, it is off by default, and the one gate
   eval still failed (pack 2.3, 2.5).
   - [O] This project decided against a hook once (D-011), for a different reason: a hook that
     reviews every session spends money on churn. A hook that only checks files exist costs
     nothing per session.
   - Trial after 5, as one of its checks. Facts about hooks are checked against Claude Code's
     documentation first (`CLAUDE.md`, rules). [I] Low priority until 2 says the ritual is
     skipped at all.
10. **An interview in Plan mode, in the founder's own sessions.** [O] Pocock's rounds: the agent
    looks up facts, the human makes decisions, every askable question comes with a recommended
    answer, and it ends when nothing is left and the human confirms (pocock 1). [O] ARC has an
    interview only in HR's hire, capped at five questions (pocock 1). [O] It conflicts with
    "make a reasonable choice and record it" and cannot work in a background run (karpathy 4).
    - Trial: the founder asks for it once, on the next plan, and says whether the plan was better
      for it. [I] A matter of taste as much as evidence; nothing measured on either side.
11. **Check a reviewer change on a second model.** [O] gstack's showcase win reversed on another
    model (evals 3.3). [O] This project's roadmap already plans a second reviewer run on Haiku
    (evals 3.3). [I] Nothing new to build; a reason not to skip that run.

### Not for ARC, on this evidence

12. **Step-by-step playbooks for each kind of task** (pstack 1, 7). [O] No evidence they raise
    compliance; gstack's test-first steps were followed and changed nothing (evals 3.1); 22
    playbooks grow against ARC's principle of small, bounded context (pstack 7).
13. **"Never block on the human"** (pstack 5). [O] Its case assumes a reader who can judge the
    work afterward; ARC's founder is learning, and ARC's principle 6 points the other way
    (pstack 7).
14. **The four rules as a file** (karpathy 2, 4). [O] No evidence; two overlap with ARC; "stop
    and ask" reverses ARC's default. [I] Its one checkable line, every changed line traces to the
    request, is what the reviewer's scope score already asks.
15. **Review roles as lenses, crews under a captain, gbrain, a template generator, a catalog of
    sixty skills** (pack 3, 4, 5, 7.3). [O] Built for a team that merges thousands of pull
    requests a month; the crew numbers are observational with no control (pack 7.2).
16. **Powered comparisons, sealed task sets, judges from another lab** (evals 5). [D] 120 paired
    tasks at five sessions a week is 24 weeks, and ARC's sessions are not paired (evals 5).
17. **A path hook for role agents** (pack 7.3). [O] It would catch most edits, not all. [I] Not
    worth a mechanism until a review shows an agent editing outside its area.
18. **Fewer decision files, deleted when replaced** (pocock 2). [O] ARC's complete history is
    untested against its cost (pocock 7). [I] It is also what the website's history view is
    built from.

### Questions for the founder

19. **Pocock's criticism.** [O] Frameworks that own the process "take away your control and make
    bugs in the process hard to resolve"; the report judges that this hits ARC, that ARC answers
    it on control and on fixing its rules, and only in part on composability: layers 0 to 3 are
    a set, and the end ritual is not optional (pocock 6). [I] Two honest responses exist. Say on
    the site and in ARC what can be taken alone. Or accept that ARC is an organization and not a
    toolkit, and say that. Which is ARC?
    - Founder, 2026-12-17: say plainly what ARC cannot do. A passage for ARC's text and the
      site, through a proposal.
20. **Should ARC name a place for skills at all?** [O] All four packs are skills loaded on
    demand; ARC names no such layer (first pass, section 4). [O] gstack's models ignored skills
    that were only installed and opened them when a hook routed to them (evals 3.1, 3.2).
    [I] The outfitter already equips agents with tools (D-020). Whether technique of Pocock's
    kind belongs there, in charters, or outside ARC is a design question this study raises and
    does not settle.
    - Founder, 2026-12-17: a place for skills if it is beneficial. Not shown yet; it stays
      open until the glossary and interview trials say more.

## 4. The mechanism, and whether to keep it

Every number is from `evals/horsemen/runs.json` and the agents' final messages.

What ran: 16 agent runs. Five researchers, six reviewers (one on a copy with planted errors),
five resolve steps. About 91 minutes of agent time: 44 research, 34 review, 13 resolve.

**The quote check (a script).**
- [O] Researchers fixed about 445 failures before handing in. [D] About 390 of them were two
  researchers citing a path without its folder; about 55 were real: wrong line numbers, quotes
  with markup inside them, evidence under the wrong kind of claim, claims with no evidence.
- [O] After hand-in, my own runs found 0 failures in every file, in both rounds.
- [O] It proves a quote stands where cited. The planted errors showed what it cannot see: a
  wrong count, a true quote given to the wrong speaker, a conclusion its evidence does not carry.
  All three passed it.
- [I] Keep. It costs nothing per run and it is why the reviews could spend their time on meaning.

**The blind review on another model.**
- [O] Planted errors: 3 of 3 found, on one topic, by one reviewer.
- [O] 49 findings on the five real reports: 9 wrong, 7 unsupported, 17 overstated, 16 missing.
  All 49 were accepted. One point from the planted copy's review stays disputed in the Karpathy
  report.
- [O] What the findings were. In three topics (`karpathy`, `pocock`, `pstack`) the main catch
  was a claim that ARC lacks something its text has, and `gstack-evals` had one such finding;
  the second round's researchers had `arc/ARC.md` in full on their reading list and three of
  four still made the fault. In `gstack-pack` it was claims about gstack taken from
  its docs that its code does not carry. In `gstack-evals` the findings changed the report's
  main conclusions: "more readers win" and "three losses" both went.
- [O] All six reviewers wrote their blind notes before opening the report (from their
  transcripts).
- [O] Reviews cost about as much as the research: 34 minutes against 44.
- [I] Keep. Without it, section 3 of this file would have told the founder to add rules ARC
  already has and to copy a removal discipline gstack does not have.

**What is not shown.**
- [O] I checked 8 findings against the files myself (2 in the pilot, 6 in the second round). The
  reviewer was right in all 8. The other 41 rest on the researcher's acceptance.
- [U] Whether researchers accept because the reviewer is right or because they defer. 49 of 49
  is too clean to tell. A planted false finding in a review would test it.
- [U] What a third reader would still find. The reviews were not reviewed.
- [O] Sonnet and Opus are one maker's models. No other vendor's model was available here.
- [O] This synthesis is one model's reading of five reports and had no reviewer.

**Faults in the setup, all mine.**
- [O] The script lost its file argument without `--root` (found by the first researcher; fixed,
  with a test).
- [O] The working folder was first under `evals/local/`, which the site's leak check reads as
  private text; the check command broke until it moved.
- [O] The brief named the old folder in four lines through the second round's research step.
- [O] A snapshot file labelled "top 40 by comments" was not sorted by comments.
- [O] Three agents reported that reading a file inside a snapshot made the harness load that
  folder's `CLAUDE.md` into their context. All say they followed none of it. [U] I have not
  checked this against Claude Code's documentation. Until it is checked, a snapshot of agent
  instructions should have those files renamed before anyone reads it.

**For next time** (candidate 4 of section 3): the fixed claim format and the quote check for
every research file; a blind second reader on another model for research that will feed
proposals; the reviewer told to open code and data behind a summary, not only the summary; the
researcher's reading list naming this project's own files that the claims will touch.

## 5. Limits

- [O] Each report read part of its source and says which; the two gstack repositories are
  thousands of files and were sampled (each report's Limits).
- [O] No pack was installed or run. Everything is read from files.
- [O] One day's snapshot. gstack changes daily; its record on 2026-12-17 may not be its record
  next month.
- [O] gstack's numbers were not recomputed by anyone here. The reviewer of `gstack-evals`
  opened the board entries behind the main ones and found them reported rightly.
- [I] Point 3 of section 1 carries the most weight and the least direct evidence. It is a reason
  to measure ARC's layers. It is not a finding that they do nothing.
