# P-009 · 2026-11-29 · The manager names the model of every run, Sonnet unless the step needs more
- **Status:** proposed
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
  **Which model.** A run started without a model runs on the manager's own. So the manager names
  one for every run it starts (the `model` of the Agent call; it outranks the charter's `model`
  field, and a resumed run keeps it):
  - `sonnet` by default: a planned build step, a fix, a docs or research step;
  - `opus` when the step's own work is an architecture decision the plan left open, or a defect
    whose cause is unknown, with the reason in one line of the task;
  - `haiku` for mechanical work: moving or renaming files, collecting numbers.

  ### Charter recipe
  ```
- **Expected effect:** the part of the work that uses most of the budget moves to a cheaper
  model, so a session with several runs is less likely to reach the limit, and Opus is spent
  where the documentation says it pays.
- **Measured by:** in the next 5 sessions that start runs, read from the transcripts: (a) every
  run is started with a model (0 of 13 now); (b) usage-limit stops: 0 (2 of 3 sessions now; shared
  with P-008, so if both are applied this number cannot tell them apart). A guard, so a cheaper
  model is not paid for in quality: in the next 8 reviewed runs, asked and done and verified are
  both at least 4 in at least 7 (7 of 7 finished runs now, all on Opus), and the founder finds no
  more defects after a reported pass than before (P-011, 1 in 3 sessions now).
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
    Opus run. That is why (b) is measured, not assumed.
- **Reaches RingoStar through:** its manager charter (HR, the founder's step), as P-006.
- **Not proposed here:** setting `model` in role agents' charters, which may also change the
  sessions the founder starts with `claude --agent` (not checked). A project-wide fallback
  through `CLAUDE_CODE_SUBAGENT_MODEL` (documented on the same page), worth adding only if (a)
  shows the manager forgetting.
