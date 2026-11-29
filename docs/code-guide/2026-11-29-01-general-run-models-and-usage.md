## Which model an agent run uses
- **What:** a run (a subagent) takes the first model it finds in this order: the `model` the
  starting session passes in the Agent call, the `model` field in the agent's charter, the
  `CLAUDE_CODE_SUBAGENT_MODEL` variable, and last the starting session's own model. A resumed
  run keeps the model it was started with.
- **Why it matters:** with none of the first three set, every run inherits the session's model.
  In RingoStar that put all 13 runs on Opus, including a 7-minute fix, and the runs made about
  85% of their sessions' output.
- **Dig deeper:** code.claude.com/docs/en/sub-agents, "Choose a model";
  code.claude.com/docs/en/costs, "Choose the right model".

## The usage limit is one budget for the whole account
- **What:** on Pro and Max plans the 5-hour and weekly limits are shared by every Claude Code
  session and by claude.ai. A run's requests count against the same limit as the session that
  started it. Only you can see how much is left, with `/usage`; a status line script also
  receives the 5-hour percentage.
- **Why it matters:** a session can be stopped by work done in an earlier session. On 2026-11-26
  a session was stopped 17 minutes after starting its runs, mostly because the session before it
  had used the window.
- **Dig deeper:** the support article "Use Claude Code with your Pro, Max, or Ultra plan";
  code.claude.com/docs/en/statusline (`rate_limits.five_hour`).
