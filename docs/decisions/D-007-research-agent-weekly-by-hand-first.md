# D-007 · 2026-11-15 · The research agent runs weekly, by hand at first
- **Why:** A scheduled cloud task works from a fresh clone, so it needs the repo on GitHub, and the prompt needs a few runs before it is worth automating.
- **Decision:** Weekly. The first runs are started by the founder in a normal session; once the prompt is stable and the repo is pushed, it becomes a weekly cloud task.
- **Consequences:** Output goes to `research/` and ends in candidate proposals. Nothing is scheduled yet.
- **Supersedes / Superseded by:** none.
