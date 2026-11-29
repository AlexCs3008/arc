# P-009 · 2026-11-29 · The manager chooses the model of every run by how demanding the step is
- **Status:** applied in v0.2 (approved by the founder 2026-11-29, in the revised form below)
- **Set:** fourth of five on how the manager runs agents (P-006 to P-010). Placed in the section
  P-006 creates; without P-006 it lands at the end of the manager's part of layer 4.
- **Observation:** observation 18, its second half: every run used its session's model
  (`research/2026-11-28-new-reviews.md`, "Candidate observations", item 1; shares counted
  2026-11-29 from the transcripts).
  - 13 of 13 runs ran on Opus 5.5, the model of the session that started them. None was started
    with a model. They include a 7-minute fix with 29 tool calls (11-21-05-audio) and a docs-only
    study (11-27-03-frontend).
  - The runs made most of the use: 87%, 85% and 85% of the output tokens of e5bdba2b, 8933dc95
    and a547898f with their runs.
  - ARC's charter recipe says the `model` field "is left out unless there's a reason", and says
    nothing about the model of a run.
  - The same happened in this repo: three visitor agents ran on the session's own model before
    the founder asked for cheaper ones (`docs/log/2026-11-16-03-site-fine-tuning-research.md`),
    the day a session here stopped at the usage limit (`docs/log/2026-11-16-02-plan-site.md`).
  - The founder's note on 11-22-01-manager asks for the manager to manage tokens and models.
- **Change:** a paragraph at the end of "Running agents" (P-006), before "Charter recipe". Old:
  ```
  ### Charter recipe
  ```
  New:
  ```
  **Which model.** A run started without a model runs on the manager's own. So the manager
  chooses a model for every run it starts, by how demanding the step is: for example `opus` for
  a complex step, `sonnet` for routine work, `haiku` for mechanical work. The choice and its
  reason go in one line of the task. (The `model` of the Agent call outranks the charter's
  `model` field, and a resumed run keeps it.)

  ### Charter recipe
  ```
- **Revised 2026-11-29:** the first text made `sonnet` the default and named the cases for
  `opus`. The founder's word: the manager chooses, Opus for a complex task, Sonnet for a cheaper
  one, and so on. The sizing study's alternative, runs on Sonnet with Opus as advisor, was not
  chosen (`research/2026-11-29-sizing-agent-runs.md`, section 5).
- **Expected effect:** the model follows the step instead of the session, so routine runs, which
  make most of the use, stop running on the most expensive model by accident, and complex steps
  still get Opus.
- **Measured by:** in the next 5 sessions that start runs, read from the transcripts: (a) every
  run is started with a model and a reason in its task (0 of 13 now); (b) the mix of models,
  recorded (13 of 13 Opus now); (c) usage-limit stops: fewer than now (2 of 3 sessions; shared
  with P-008, so the two cannot be told apart). A guard, so a cheaper model is not paid for in
  quality: in the next 8 reviewed runs, asked and done and verified are both at least 4 in at
  least 7 (7 of 7 finished runs now, all on Opus), and the founder finds no more defects after a
  reported pass than before (P-011, 1 in 3 sessions now).
- **Checked against the documentation (2026-11-29):**
  - code.claude.com/docs/en/sub-agents, "Choose a model": "By default, a subagent you define runs
    on the same model as the conversation that starts it." The order Claude Code follows: "The
    per-invocation `model` parameter, which Claude can pass when it starts the subagent. On an
    Agent tool call, the parameter takes a model alias, not a full model ID or `inherit`", then
    the charter's `model` field, then the `CLAUDE_CODE_SUBAGENT_MODEL` variable, then the main
    conversation's model. "If Claude passed an alias, the subagent keeps that alias when it
    resumes or receives a follow-up message."
  - code.claude.com/docs/en/costs, "Choose the right model": "Sonnet handles most coding tasks
    well and costs less than Opus. Reserve Opus for complex architectural decisions or
    multi-step reasoning." "For simple subagent tasks, specify `model: haiku` in your subagent
    configuration."
  - Not stated in the documentation: how much less of the plan limit a Sonnet run uses than an
    Opus run. That is why (c) is measured, not assumed.
- **Reaches RingoStar through:** its manager charter (HR, the founder's step), as P-006.
- **Not proposed here:** setting `model` in role agents' charters, which may also change the
  sessions the founder starts with `claude --agent` (not checked). The advisor (Claude Code's
  `advisorModel`), which could be tried later beside this rule.
