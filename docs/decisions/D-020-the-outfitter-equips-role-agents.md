# D-020 · 2026-11-28 · The outfitter equips role agents: it recommends, the founder installs
- **Why:** The founder wants an agent, universal like HR, that researches the best tools and
  techniques for each role agent's area, so the agents get better (roadmap Track T).
- **Decision:** A user-level agent named outfitter. Its source is `arc/outfitter/outfitter.md`,
  versioned like the reviewer; `~/.claude/agents/outfitter.md` is a link to it, so every project
  runs the current text (the link was tried from RingoStar's folder, 2026-11-28). It runs after
  an agent's `Onboard`. It shows the founder every query before sending it, never installs, and
  asks yes or no per item. It writes `docs/team/<name>/TOOLKIT.md` (at most five items, under 40
  lines, read at start) and a dated evidence file, and changes two places in the charter after
  the founder's yes: the "Reads at start" line and inline `mcpServers` entries, which connect
  only for that agent (tried with a stub server under `claude --agent`).
- **Consequences:** HR still owns the rest of each charter. An inline server in a project charter
  connects only once that folder is trusted. Its outputs stay in the project; ARC takes numbers
  only (D-003). It enters ARC's text through P-006 after the trial (T2, T3). The agent file holds
  this machine's path to ARC, like the review skills (D-019).
- **Supersedes / Superseded by:** none.
- **Note (2026-11-29):** "P-006" above was the number planned for the outfitter's proposal; it
  went to the manager's runs (ARC v0.2). The outfitter's proposal takes the next free number.
