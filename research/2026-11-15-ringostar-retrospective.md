# RingoStar retrospective: which measurements of an ARC session mean something

2026-11-15 · phase E1 · data: `evals/ringostar/sessions.json` (schema next to it) · script:
`scripts/ringostar-study.mjs`

Corrected 2026-11-15: founder prompts were counted too high in 5 of 35 rows, because a prompt
the founder resubmitted stays in the transcript twice. The counts below are the corrected ones
(before: 46, 66, 12, and 8 for the first manager session).

Labels: **[O]** observed in the data · **[D]** derived from it · **[I]** inferred · **[U]** unknown.

## What was measured

- 24 saved Claude Code transcripts of RingoStar (2026-10-15 to 2026-11-12) and the 11 role-agent
  runs saved inside two of them: 35 rows. 4 are from before ARC was adopted (2026-10-20). [O]
- 64 log entries (25 before ARC, 39 since) and 70 commits. [O]
- Only numbers and agent names were taken. No conversation text was stored; a test checks this.

Reproduce: `node scripts/ringostar-study.mjs "<ringo_star>" ~/.claude/projects/<its folder> evals/ringostar/sessions.json`

## What a saved transcript holds

- Token use of every model response, tool calls with their inputs, tool errors, timestamps, the
  founder's typed prompts, and context compactions. [O]
- The role agent the session ran as (`agent-setting`). [O]
- Claude Code's own cost estimate for the session (`cost-state`: dollars, tokens per model, lines
  added and removed). So cost can be read; it was an open question. [O]
- Agents started by another session are saved under that session with their agent name, but
  without a cost of their own; their cost is inside the parent's. [O]
- Transcripts are removed after a retention period (30 days by default). The oldest one here is
  31 days old. History that is not captured at the end of a session is lost. [I]

## Findings

1. **A Claude session is not an ARC session.** ARC's unit is one log entry. In practice 9 of 20
   sessions since adoption hold 2 to 5 log entries: the founder keeps the conversation open and
   gives the next task. [O] The 4 compacted sessions among those 20 are the two audio sessions
   with 5 and 4 log entries, one frontend session with 3, and one general session. No session
   with a single task compacted, except that general one. [O] Compaction is where a session loses
   what it read at the start, which is the thing ARC is built to protect. [I]

2. **Every session starts at about 49,000 tokens before it has read anything** (39,000 for
   agents started by another session). [O] That is Claude Code itself, its tools and connectors.
   ARC's hub and charter are small next to it. [I]

3. **Agents do not reach their first change with less context than the general sessions before
   ARC.** Context added between the first response and the first change, median: 34,000 tokens
   before ARC (4 sessions), 42,000 for working agent sessions (4), 44,000 for onboarding sessions
   (10), 71,000 for agents started by the manager (7 that changed files). [D] This is the
   opposite of what ARC promises, but it is weak evidence: 4 sessions before ARC, on a project
   that was a quarter of its later size, and a first change that is often a document. [I]
   It is the measurement most worth watching.

4. **The team works differently from how ARC describes it.** On 2026-11-12 the manager started
   the role agents itself, 11 runs in two sessions, instead of leaving inbox items for sessions
   the founder opens. [O] Those runs are short (median 16 active minutes), none compacted, and
   their tool error rate is 2 percent against 4 percent before ARC. [D] The two manager sessions
   cost 29.93 and 21.07 dollars for 7 and 4 founder prompts. [O] ARC draft 1 does not describe
   this way of working, and the manager's charter says it never builds. [O]

5. **Steering went down.** Before ARC: 43 founder prompts over 25 log entries. Since: 63 prompts
   over 39 log entries and 53 commits, of which 14 came from agents the manager started. [O]
   In the two manager-run sessions, 11 prompts produced 25 commits. [D] Whether the results were
   as good is the founder's call; the logs show feedback rounds in 6 of 64 entries. [O]

6. **Cost per commit is about the same either way.** Manager-run: 51.00 dollars for 25 commits.
   Agent sessions the founder ran directly: 34.57 dollars for 13 commits. [D] Commits are an
   uneven unit, so this only says there is no large difference. [I]

7. **"Not verified" has no spread.** 35 of 39 entries since ARC list something. [O] As written it
   cannot tell a careful session from a careless one; what would is whether the item was later
   closed, and nothing records that. [I]

## Measurements to adopt

| # | Measurement | Why it is kept |
|---|---|---|
| 1 | Tasks per conversation, with compactions | Finding 1: it predicts compaction, and it is cheap. |
| 2 | Context added before the first change | Finding 3: the direct test of "starts briefed and narrow". |
| 3 | Peak context | Shows whether a session stayed bounded even without compaction. |
| 4 | Founder prompts per task | Finding 5: how much steering a result needed. |
| 5 | Cost and active minutes per task, subagents included | The efficiency number; must be captured at session end. |
| 6 | Tool error rate | Moves between ways of working (finding 4); cheap. |

## Measurements dropped

- **Files read:** agents mostly read with shell commands, so the Read tool shows 0 files in 12
  of 24 sessions. [O]
- **"Not verified" present:** no spread (finding 7).
- **Model messages and tool calls:** they follow active minutes and add nothing.
- **Lines added and removed, log words:** volume, not quality.
- **Commits alone:** uneven unit; kept only as a divisor.

## Limits

- No ground truth. Nothing here says which sessions were good; that needs the founder's rating
  of a sample (roadmap E1, founder criterion). Until then the six are candidates. [U]
- One project, 35 rows, and the comparison before and after ARC is confounded by the project
  growing.
- Dates in transcripts are UTC and dates in log names are local, so the count of log entries
  per session can be off by one near midnight.
- A "task" is counted as a log entry; an agent that skips its log entry hides a task.
- The first change is the first Edit or Write of any file, documents included.

## Candidate proposals for ARC

1. One task per conversation: after the end ritual, start a new session for the next task.
2. Describe the manager starting role agents itself, with its rules, since it is what happens.
3. Give each "Not verified" item a way to be closed, so open ones can be counted.
4. Record the six measurements at the end of every session (this is phase E3).
