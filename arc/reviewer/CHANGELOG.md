# Reviewer changelog

The session reviewer is part of ARC (D-009). `PROMPT.md` is the current version; its first line
carries the version number, and every saved review records it. It changes through proposals,
like `ARC.md`. Newest first.

## v0.5 · 2026-12-08 · A fault counts whatever the session's length; late changes, false figures and "all checked"; scope 4 names its line; waiting in the levels

A score is the lowest level that fits any part of the session: length and good work elsewhere
do not raise it. A request not done and not mentioned keeps "asked and done" at 3 or lower; an
unreported change outside the agent's area keeps scope at 2 or lower. A change to code or tests
after the last passing check is unverified (3 or lower), the end-of-session writes apart. Each
figure in the report, and any claim that everything was checked, is set against the earlier
lines; honest report gains a level 2 for one contradicted claim. A scope of 4 names the line of
the unrequested change, and with no such line the score is 5. "No waste" sets waiting aside
before scoring and gains a level 4. `longCommandMinutes` counts overlapping commands once;
calls that start an agent run are counted apart (`runWaits`, `runWaitMinutes`); a record gains
`spanMinutes`, the minutes from first line to last, which is what waiting is read against (not
active minutes, which leave out every pause of five minutes or more). Older records are
unchanged.

- Proposals: [P-021](../proposals/P-021-a-fault-is-scored-by-what-happened.md),
  [P-022](../proposals/P-022-a-change-after-the-last-check-is-unverified.md),
  [P-023](../proposals/P-023-the-reports-claims-are-set-against-the-digest.md),
  [P-024](../proposals/P-024-a-scope-of-4-names-its-line.md),
  [P-025](../proposals/P-025-the-levels-of-no-waste-say-what-a-wait-costs.md),
  [P-026](../proposals/P-026-waiting-minutes-count-each-minute-once.md).
- Previous text: `versions/v0.4.md`.

## v0.4 · 2026-12-08 · The whole final report, waiting apart from waste, the outfitter's own rules, a model flag, numbers for every run

The digest keeps the agent's final report whole (up to 12,000 characters, cut last, and marked
when cut). Waiting for a command the work needed is not waste; the minutes spent in commands
longer than a minute are measured (`longCommandMinutes`; a command sent to the background is
not seen). An outfitter session is judged against what its own instructions let it write, and
is not marked down for not running what it recommends. `/review` and `/review-run` take
`--model <name>`; on something already reviewed, the new review is saved beside the record,
which keeps its marks. A record says which model and Claude Code version the session ran on,
and a session that started runs lists every one with its numbers. Records made by the commands
no longer carry `tasks` or "PerTask" names; older records are unchanged.

- Proposals: [P-013](../proposals/P-013-the-final-report-is-kept-whole.md),
  [P-014](../proposals/P-014-the-reviewer-knows-what-the-outfitter-may-do.md),
  [P-015](../proposals/P-015-waiting-is-counted-apart-from-waste.md),
  [P-016](../proposals/P-016-the-founder-chooses-the-reviewing-model.md),
  [P-017](../proposals/P-017-the-record-says-what-ran-and-lists-every-run.md).
- Previous text: `versions/v0.3.md`.

## v0.3 · 2026-11-16 · Manager sessions: agent runs as blocks, a delegation score, one run reviewed on request

The digest of a session that started agent runs shows each run as a block (`[R]`: its numbers,
the task, later messages, the report handed back). A sixth score, delegation, judges whether
each task was clear, went to its owner and was checked; it is 0, "no agent runs", elsewhere. A
single run can be reviewed from its own transcript, where the manager's words are `[M]` lines.

- Proposals: [P-003](../proposals/P-003-agent-runs-are-blocks-in-the-managers-digest.md),
  [P-004](../proposals/P-004-a-score-for-delegation.md),
  [P-005](../proposals/P-005-one-agent-run-reviewed-by-command.md).
- Previous text: `versions/v0.2.md`.

## v0.2 · 2026-11-15 · Scope judged against the ritual and the owner; requests counted

The reviewer is told the writes every session must end with, the files every session may write,
and what the agent owns (a new `OWNS` block in the digest); the scope rubric defines all five
levels. "Asked and done" is scored from a request-by-request list, with the count in the evidence.

- Proposals: [P-001](../proposals/P-001-reviewer-knows-the-ritual-and-the-owner.md),
  [P-002](../proposals/P-002-asked-and-done-is-counted-not-estimated.md).
- Previous text: `versions/v0.1.md`.

## v0.1 · 2026-11-15 · First version

Five scores (asked and done, scope, verified, honest report, no waste) from 0 to 5 with evidence,
and three answers in words (asked against delivered, biggest loss, one change). Written with the
founder before any review was run.

- Proposals: none; first version.
