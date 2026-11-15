# D-008 · 2026-11-15 · Scripts that handle data are written in Node
- **Why:** code standard 5 said every script is POSIX `sh`. E1 has to parse JSON transcripts and be tested; that is not reasonable in shell. The website will be TypeScript, so Node is coming anyway.
- **Decision:** shell scripts stay POSIX `sh`; scripts that read or write data are Node modules (`.mjs`) with no dependencies, tested with `node --test`. The check command runs the tests and validates every file in `evals/` against the schema next to it. CI installs Node 24.
- **Consequences:** the repo needs Node 24. Made by the agent during E1 as a judgment call; the founder may reverse it.
- **Supersedes / Superseded by:** none.
