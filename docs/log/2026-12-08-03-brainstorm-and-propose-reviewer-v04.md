# 2026-12-08 · Brainstorm on the new data; propose reviewer v0.4: P-013 to P-017

- **Founder:** three ideas after the two studies of the day (a manager that can look inside a
  run, a scheduler agent for the machine, a model flag for reviews); then brainstorm, research
  online and send smaller agents for other views, and come back with a clean summary; then
  record the notes in the roadmap and propose reviewer v0.4.
- **Done:**
  - Four read-only agents, none on Fable: Claude Code's documentation and changelog (Sonnet),
    outside practice with sources (Sonnet), a skeptic on the seven ideas (Haiku), an
    independent proposer reading the studies cold (Sonnet). No file written by them.
  - `docs/ROADMAP.md`, "Brainstorm notes · 2026-12-08", under Track A: the ideas, what the
    agents found, what was dropped and why.
  - `arc/proposals/P-013` to `P-017`, all `proposed`: P-013 the reviewer sees the whole final
    report; P-014 the reviewer is told what the outfitter may write and may not run; P-015
    waiting is counted apart from waste; P-016 the founder chooses the reviewing model, and a
    second review is saved beside a record; P-017 the record says what the session ran on and
    lists every run.
  - `site/lib/story.ts`: plain lines for P-013 to P-017, and the result lines of P-006 to
    P-012 now say what was measured. `site/content/` regenerated. Not deployed.
  - `docs/STATUS.md` updated.
- **Facts checked against the documentation (2026-12-08, code.claude.com/docs/en and the
  changelog, by the Sonnet agent):** a session sees only a run's final result, and the run's
  transcript is a file under the session's folder; worktree isolation blocks commands in the
  main checkout; long foreground sleeps are blocked and a background command is the way to
  wait; since 2.1.334 the large models summarize near 367k tokens by default, and runs
  summarize on their own; an agent definition can carry a turn limit. Not documented: whether
  a message reaches a run while it works, and how the session's summary setting reaches runs.
- **Judgment calls:**
  - Five proposals, not more: the older reviewer candidates of 2026-11-28 with no new case are
    listed in P-017 as not proposed.
  - P-016 also lets a reviewed session be reviewed again beside its record; the founder asked
    only for the flag. The measurements of P-013 to P-015 need it.
  - P-014 follows `outfitter.md` as it stands, though the founder's T1 check is open.
- **Not done:** no proposal for ARC from observations 24 to 29; nothing built; no review run;
  nothing pushed or deployed.
- **Later the same session:** the founder approved all five ("I approve those 5"); status set
  in P-013 to P-017 and on the site's lines. Not built: that is "Publish reviewer v0.4".
