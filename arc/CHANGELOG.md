# ARC changelog

One entry per published version, newest first. Each entry links the proposals it applied.
The website's history view is built from this file, `versions/` and `proposals/`.

## v0.4 · 2026-12-17 · ARC says what it is; its limits are checked; its memory is read for faults

From a study of four popular packs of agent skills and seven trials of what they suggested
(`research/2026-12-17-horsemen-observations-for-arc.md`, `...-horsemen-trials.md`). Three
additions. The opening says what ARC is, a harness for building with agents in checked steps and
keeping the record, and that it is text and not enforcement: only what the check command tests
is certain to hold. The size limits ARC sets go into every project's check command, and the
inbox between agents gets a limit of its own. Before a version or a release, one session reads
the memory files against the code and each other; a decision that replaces an older one is
marked on the older file.

- Proposals: [P-027](proposals/P-027-arc-says-what-it-is-and-what-it-is-not.md),
  [P-028](proposals/P-028-size-limits-are-checked-and-the-inbox-has-one.md),
  [P-029](proposals/P-029-memory-is-read-for-faults-before-a-version.md).
- P-027 was cut before approval from about 20 lines to 4; what ARC is not, for a person
  deciding whether to use it, goes to the website.
- Decided the same day, without a change of text: P-007 was not met and is kept, revised once
  with a new pass mark (D-022). From this version on a proposal says how its exposure is seen
  and what follows if it is not met.
- To use it in a project already running ARC: add the size limits to its check command
  (`CLAUDE.md` and `STATUS.md` under 80 lines, each `NOTES.md` under 60, each `INBOX.md` under
  6,000 characters) and bring the files under them first, or the check fails.
- Previous text: `versions/v0.3.md`.

## v0.3 · 2026-12-08 · Runs share a machine, know their working place, and carry a budget

From the 15 runs and 5 manager sessions reviewed in RingoStar after v0.2. Three additions to how
the manager runs agents. Runs side by side share one machine: the manager starts no more than it
carries, a check that fails under load is run again alone before it is called flaky, and a
project whose runs work side by side gives its check command a lock. One short note,
`docs/team/RUNS.md`, tells every run the rules of the place it works in, and every task names
it first. Every task carries a budget in minutes; work that may not end says what happens at the
budget; and the manager looks inside a run only when it is well past its budget, then tells the
founder.

- Proposals: [P-018](proposals/P-018-one-full-check-at-a-time.md),
  [P-019](proposals/P-019-the-working-place-note.md),
  [P-020](proposals/P-020-a-budget-for-open-ended-work.md).
- P-018 was revised before approval: the lock applies only where runs work side by side, not to
  every project at setup. From this version on every proposal carries a Scope line.
- To use it in a project already running ARC: the manager writes `docs/team/RUNS.md` and its
  charter gains the new rules (the machine, the note first in every task's reading list, the
  budget line, when to look inside a run), since a manager does not read `ARC.md` by itself. HR
  does the charter. Where runs work side by side, whoever owns the check command adds the lock.
- Previous text: `versions/v0.2.md`.

## v0.2 · 2026-11-29 · The manager runs agents; the app is checked the way the founder uses it

The first version made through the proposal process, from what 13 reviewed sessions and runs in
RingoStar showed. The manager may start role agents as runs, and a new section, "Running agents",
says how: what a run is, what its task carries, that runs go side by side only when their work is
independent, that the manager chooses each run's model by how demanding the step is, and that it
checks a run's work before passing it to the founder. Layer 0 gains "The app path": the check
command drives the app itself, and only what needs the founder's device or account is left to the
founder, named when the step is planned. The roster says who owns new files.

- Proposals: [P-006](proposals/P-006-the-manager-starts-runs.md),
  [P-007](proposals/P-007-what-a-runs-task-carries.md),
  [P-008](proposals/P-008-independent-runs-side-by-side.md),
  [P-009](proposals/P-009-the-manager-picks-each-runs-model.md),
  [P-010](proposals/P-010-the-manager-checks-before-passing-on.md),
  [P-011](proposals/P-011-agents-drive-the-app-path.md),
  [P-012](proposals/P-012-new-files-have-an-owner.md).
- P-007, P-008 and P-009 were revised before approval, after a study of whether runs should be
  split into smaller changes (it found they should not, by size).
- To use it in a project already running ARC: the manager's charter needs the "Running agents"
  rules, since a manager does not read `ARC.md` by itself; each role charter's "Done means" and
  "Off-limits" change (the app path; an agent's own new files in its roster row); the roster
  needs the rule on new files and an owner for files no row names; and the app path, if the
  project lacks one, becomes a roadmap step. HR does the charters and the roster.
- Previous text: `versions/v0.1.md`.

## v0.1 · 2026-10-20 · Draft 1, the baseline

The text as it stood when this repo became the home of ARC (2026-11-15, D-001). It is the earliest
surviving text, not the first one written: on 2026-10-20 it was already revised once, in place and
without a record, after the first manager hire in RingoStar (first hire, team view, NOTES header,
inbox format, roadmap ownership, saved memory, adoption steps).

- Proposals: none; this version predates the proposal process.
