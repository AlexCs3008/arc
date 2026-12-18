# q02: agent that reads failed queries and fixes tools or skills files overnight

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18 · Query: `agent that monitors failed agent queries and automatically fixes tools or skills file overnight` · Written by a Sonnet agent, not reviewed.

## Answer
- Real, first-hand overnight loops exist, but the one clearly described (Sentry) stops at filing tickets; a person makes the fix.
- Vendors (Datadog) describe diagnosis, a proposed fix and tests as automatic, with people approving each step.
- Fully automatic edits to prompts or skill files are only shown in research benchmarks, and there the gain depends on a gate: a held-out check that rejects any edit that breaks something that worked.
- Without the gate, self-written skills or notes are no better than none, and can regress earlier behaviour.
- No account was found of a team letting an agent change production prompts or skills with nobody approving, with cost and breakage numbers.

## What the sources say
- [O] Sentry runs a daily routine over about 800 overnight conversations; it flags broken ones and files tickets.
  > q02/sentry.txt:189 | files tickets for anything new
- [O] It reads aggregate tool error rates, samples failing spans, samples whole conversations with and without errors, then searches the tracker so it files only new items.
  > q02/sentry.txt:202 | Search our Linear project for existing tickets, and file new ones only for what isn’t already tracked.
- [O] The prompt is plain; judgment is left to the model, data pulling to an MCP server.
  > q02/sentry.txt:203 | The prompt behind it is intentionally plain to let the LLM handle most of the work and judgment.
- [O] Sampling good conversations mattered: a run with no tool errors can still reach a wrong conclusion.
  > q02/sentry.txt:237 | Sampling both success and failure conversations, not just the ones with tool errors, mattered more than expected.
- [O] Its example finding was a tool whose input the agent had to guess; the fix was to supply the value (a change to the tool or its inputs, made by people).
  > q02/sentry.txt:233 | Just give the agent the repo name instead of making it guess.
- [O] Datadog's Insights groups recurring failures in production traces and recommends fixes; people review and approve at each step.
  > q02/datadog.txt:13 | Your team reviews and approves at each step
- [O] A coding agent can be scheduled to work through findings by severity, preparing pull requests and updating finding status.
  > q02/datadog.txt:42 | You can also schedule that agent to work through open findings by severity
- [O] Datadog closes a finding automatically when the behaviour stops appearing, and keeps failing cases as regression data.
  > q02/datadog.txt:82 | Later analyses resolve it automatically when the behavior no longer appears.
- [O] Scale Labs reports agents fail silently more than loudly: 50 of 51 wrong runs on one benchmark marked themselves complete (the author reports).
  > q02/scale.txt:48 | 50 of 51 incorrect traces (98%) marked themselves task_completed=true
- [O] In their autonomous patcher test, a patcher with no analysis report got worse by round 3; with a report it held at 0.81 to 0.84.
  > q02/scale.txt:41 | A no-report control regressed by round 3: without analysis input, the patcher invented its own (often wrong) priorities.
- [O] Scale lists automatic patching with humans only at decision points as a future direction, not something built.
  > q02/scale.txt:61 | with humans in the loop only at decision points
- [O] GRASP accepts a skill-library edit only if it beats the current library on a held-out probe with no new regression.
  > q02/grasp.txt:108 | admitting each candidate only if it produces a net improvement on a balanced held-out probe under a hard regression budget
- [O] The authors report that skill writing without validation is no better than no skills, and a note fixing one trajectory can silently break another.
  > q02/grasp.txt:108 | which without validation is no better than using no skills
  > q02/grasp.txt:108 | a note that fixes one trajectory can silently regress another
- [O] The authors report 40.6% to 88.8% on one clinical benchmark; library kept small, versioned and reversible.
  > q02/grasp.txt:113 | The library remains small, versioned, and reversible.
- [O] Cost: validation dominates; about 411 probe calls per batch.
  > q02/grasp.txt:456 | 411 probe calls per batch
- [O] A pre-registered study on a small frozen model: notes from failures beat a matched search without failures by 4.0 points, but showed no demonstrated gain in full conversations.
  > q02/failtraces.txt:36 | In full customer-service conversations the same notes showed no demonstrated improvement.
- [O] On one tool-use benchmark no lesson written from traces passed the screen.
  > q02/failtraces.txt:49 | On BFCL no lesson written from traces passed the screen
- [O] That paper cites reports of regressions: all sixteen evolved agents in one study lost tasks they had solved; agents' self-written skills scored below no skills in another.
  > q02/failtraces.txt:48 | all sixteen evolved agents in one study lost tasks they had previously solved
  > q02/failtraces.txt:48 | skills an agent wrote for itself scored 42.9%, against 45.5% with no skills
- [I] Pattern across sources: the loop that works reads many traces at once (not one), samples successes as well as failures, and puts a check between proposal and change.

## What it would change in ARC, if anything
- Scope: every project. ARC's by-hand loop (review, proposal, approval) matches the practice of the one first-hand account; nothing says to automate approval.
- Possible, small: an overnight read-only job that scans session reviews and transcripts and files candidate findings for the founder (Sentry's pattern, tickets not edits). It would help with the founder-as-bottleneck problem only if the founder ignores a long queue less, which nothing here tests.
- Keep a regression check before any ARC change is accepted (GRASP, Datadog): ARC's pass mark on proposals already is one; make sure it includes previously-good behaviour, not only the target failure.
- Sample good sessions too, not only reviewed-bad ones (Sentry).
- Not supported: letting an agent edit ARC.md or skills unapproved.

## How good the evidence is
- Sentry: first-hand, one team, 2026-08, no cost figures, no breakage reported; reads as a small success story from a vendor's own product blog.
- Datadog: vendor marketing for its product; describes a worked example, not measured customer results.
- Scale Labs: company research with a paper; numbers are the author's own, on benchmarks, with human engineers doing the patching in the headline result.
- GRASP and the frozen-weights paper: arXiv preprints, benchmark-only, not peer reviewed as fetched. The second is the most sceptical and pre-registered.
- All dates 2026; nothing older.

## Not found
- A named team letting an agent change production prompts, tools or skill files with no approver, with cost, breakage and rollback data.
- The YC talk itself was not fetched; its claims are untested here.
- Cost per night for any overnight loop (only GRASP's probe-call count).
- Sources on Agent Workflow Memory and ExpeL results were not read.

## Limits
- Five sources read, via text conversion of HTML pages; I read the abstracts and key sections of the papers, not all their tables.
- Search tool summaries led me to sources; claims above rest only on the saved files.
