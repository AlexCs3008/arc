# q08: what a person running many coding agents still reviews, and what happens to checks that wait

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18. Written by a Sonnet agent, not reviewed.
Query: `solo founder running many coding agents in parallel review bottleneck what I stopped reviewing`

## Answer
- Everyone who runs agents in parallel says the person's review capacity is the limit, not the agents.
- Nobody found says "I stopped reviewing X" as a plan. What is described is a shift: from approving each action to
  letting the agent run and stepping in on triggers (risk area, repeated failure, size, push or deploy).
- Anthropic's own data: people accept 93% of prompts, so prompts become noise (approval fatigue).
- The one first-hand account of unplanned non-reviewing (two founders, about a fifth of the code read) went wrong in
  money code; the fix was a map file, reading money/auth/database code, and a ratio of merged to read lines.
- Formal approval design says an unanswered request must resolve to deny/expired, never to allow. No source gives a
  rule for a human check that lapses in a solo, judgment-based setting.

## What the sources say
- [O] Anthropic names approval fatigue and gives the acceptance rate.
  > q08/auto.txt:6 | Over time that leads to approval fatigue, where people stop paying close attention to what they're approving.
  > q08/auto.txt:7 | in practice users accept 93% of them anyway.
- [O] Experienced users move from approving each step to intervening when needed (Anthropic reports, on its own usage data).
  > q08/autonomy.txt:10 | As users gain experience with Claude Code, they tend to stop reviewing each action and instead let Claude run autonomously
  > q08/autonomy.txt:39 | New users (those with around 10 sessions) interrupt Claude in 5% of turns, while more experienced users interrupt in around 9% of turns
- [O] Anthropic's conclusion: oversight is being able to step in, not approving every action.
  > q08/autonomy.txt:42 | effective oversight doesn’t require approving every action but being in a position to intervene when it matters.
- [O] Willison: review is the limit, and he reviews one significant change at a time.
  > q08/willison.txt:8 | the natural bottleneck on all of this is how fast I can review the results.
  > q08/willison.txt:10 | I can only focus on reviewing and landing one significant change at a time
- [O] Willison reduces review cost by writing the spec himself, and chooses where to give up approvals by risk of the context.
  > q08/willison.txt:28 | Code that started from your own specification is a lot less effort to review.
  > q08/willison.txt:34 | running in YOLO mode (no approvals) for tasks where I’m confident malicious instructions can’t sneak into the context.
- [O] A consultant who took over a founder-built, agent-written product reports what non-review cost.
  > q08/nobody.txt:22 | His honest guess was that he'd read maybe a fifth of it carefully.
  > q08/nobody.txt:23 | The rest he'd reviewed the way you review a demo: does the feature work, does the screen look right, ship it.
- [O] His minimum reading rules: one thing per feature, in money/auth/database code; delete tests failing over a day; a ratio.
  > q08/nobody.txt:47 | Read one thing per feature. At that pace you won't read the whole diff, so read the one function that touches money, or auth, or the database.
  > q08/nobody.txt:52 | If a team working this way puts one metric on the wall, it should be lines merged per week divided by lines a human read with attention.
- [O] Same account: after the fix the founder read only billing and auth diffs, and the agent kept writing most code.
  > q08/nobody.txt:55 | The founder reads the diffs for anything under billing and auth, and I read the rest.
- [O] A developer reports that skipping permissions let the agent grade its own work (circular validation); his fix is
  external checks plus written escalation triggers.
  > q08/ci.txt:23 | The agent wrote the tests. The agent wrote the bugs. And the agent's tests said the bugs were correct.
  > q08/ci.txt:94 | - Security-related changes (auth, encryption, permissions) -> human review
- [O] Approval design for governance: an expired or missing answer is never an allow.
  > q08/adr.txt:154 | expiry, transport failure, invalid identity, invalid schema, or missing required response resolves to deny or expired, never allow.
  > q08/adr.txt:203 | Deprecate timeout auto-approval and unverified body-supplied approver identity.
- [I] The founder's reading that an old unanswered check "was probably chosen to be ignored" is the same drift Anthropic
  describes (attention fades), but nothing found says silence equals a decision. Rests on auto.txt:6 and adr.txt:154.
- [D] A cheaper, safer pattern than one long queue: triggers that stop the agent (risk area, 3 failures, size, push),
  plus a short list of checks only the founder can do. Derived from ci.txt:94 and nobody.txt:47.

## What it would change in ARC, if anything
Scope: every project (a rule for the founder-check queue in the template), not a version bump by itself. Candidate
rules, to be tried, not adopted:
1. Each founder check gets a date and a default. If unanswered after N days (say 14), it moves to "lapsed" with the
   default the proposal named (hold the change, or ship it). Silence is recorded as "lapsed", not as approval.
2. Split checks by what the default should be. Rule changes to ARC: default hold. Look and feel, real devices: default
   ship with the check marked "unverified", and say so on the site/status.
3. Cap the open queue (for example 5). A sixth item forces the oldest to be decided, lapsed or dropped. Fewer items
   means each one is read, which is the approval-fatigue lesson.
4. Never let lapse cover money, auth, data loss or publishing: these keep a hard stop (all sources agree on them).
5. Weekly "read one thing" per area, named in advance, rather than reading everything.
6. A second-model or test check does not replace the founder check on look and feel; it only narrows what reaches him.
7. Track merged-versus-read as a number in STATUS (here: items shipped versus items the founder looked at).

## How good the evidence is
- Anthropic pages: first-hand, measured on its own usage (hundreds of thousands of sessions); the company sells the
  product, and the 93% comes from its pitch for auto mode. Best evidence of fatigue; says nothing about a solo founder's queue.
- Willison: respected practitioner, first-hand, one person, Oct 2025, mostly open-source work.
- Zeybek: first-hand but anecdotal, one codebase; line counts are the author's own.
- kenimo49: blog, one author, plausible but unverified; mixes in Anthropic numbers.
- Microsoft ADR: a design proposal, not field data; it covers machine-to-human approval, not a founder's backlog.

## Not found
- A first-hand account of a founder who deliberately stopped reviewing a named category and later measured the result.
- Any explicit "this check expires after N days" rule for human judgment checks (only timeout rules for automated gates).
- Studies of rubber-stamping with real error rates for code approval (only the 93% acceptance figure).
- Reviews by a second model as a replacement for a human: searched, no measured result read.

## Limits
Six sources read; search was web-only and shallow (about six queries). Two sources lack dates on the page. Search
engine summaries pointed to more posts (for example other parallel-agent write-ups) that were not opened.
