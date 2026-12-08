# Process

Needs Node 24 and `lefthook install` (once per clone). The check command is
`scripts/check.sh`; it runs in the pre-commit hook and in CI.

## Modes
The founder's prompt sets the mode. Only Build and Quick change write code or change files
outside the docs.

| Founder says | Mode | Output |
|---|---|---|
| "Let's brainstorm X" | Discuss | Ideas as dated notes in the roadmap |
| "Research X", "Study X" | Research | `research/<date>-<topic>.md`, labelled and cited |
| "Plan X" | Plan | Roadmap phases with criteria and "Decisions for your review"; then stop |
| "Propose X for ARC" | Propose | A proposal file in `arc/proposals/`; then stop |
| "Implement phase W1", "next step" | Build | Phases built, checked, committed; stop where the prompt says |
| "Fix X", "change X" | Quick change | A small change outside the plan, checked and committed |

## Planning
Write the plan into `docs/ROADMAP.md`. Split it into phases, each building on the last and each
producing something the founder can look at. Give each phase success criteria as checkboxes:
- criteria the agent verifies itself: commands and their output, tests, generated files, pages
  checked in the browser;
- criteria only the founder can check, marked `**Founder:**` (look, feel, taste, what is public).
List the choices the founder may want to change under "Decisions for your review".

## Building
The founder decides how far the agent goes. Build exactly the phases the prompt names; if it names
none, build one and stop. For each phase: build it with tests, check every agent criterion and fix
what fails, tick them, commit through the hook. Never continue past the stop point.

At the stop, give a review report:
1. **Built:** what was built, in 2-4 lines.
2. **Checks:** each agent criterion, passed or failed, with the evidence.
3. **Your check:** exact steps for each `**Founder:**` criterion.
4. **Judgment calls:** decisions made along the way that the founder may want to reverse.

Founder feedback is worked in rounds ("Feedback round 1, 2, ..." in the log). A `**Founder:**`
criterion is ticked only when the founder accepts it.

When blocked: if the only way forward breaks a rule, stop and ask. If a reasonable choice exists,
make it, record a decision, and list it under "Judgment calls".

## Changing ARC
ARC's text (`arc/ARC.md`) is the product. It changes only this way (D-002):

1. **Observe.** Something seen in a session review, a study, research or the founder's own use.
2. **Propose.** `arc/proposals/P-<nnn>-<slug>.md`, status `proposed`:
   ```markdown
   # P-003 · 2026-11-20 · <the change in one line>
   - **Status:** proposed | approved | rejected | applied in v0.2
   - **Observation:** <what was seen, with the evidence: files, numbers, review ids>
   - **Change:** <the exact edit to ARC: section, old text, new text>
   - **Scope:** <every project, some projects (which, and why), or left to each project>
   - **Expected effect:** <what should get better>
   - **Measured by:** <the number or check that will show it, and when we look>
   ```
3. **Approve.** Only the founder sets `approved` or `rejected`. Rejected proposals are kept.
4. **Publish.** Apply the approved proposals to `arc/ARC.md`, copy it to `arc/versions/v<x.y>.md`,
   add its line to `arc/versions/SHA256SUMS`, add a `CHANGELOG.md` entry linking the proposals,
   and set each proposal to `applied in v<x.y>`. One commit. Versions count up from v0.1.

The reviewer (`arc/reviewer/`) changes the same way. Its version is the first line of
`PROMPT.md`; publishing copies the previous text to `arc/reviewer/versions/` and adds an entry to
`arc/reviewer/CHANGELOG.md`. After a proposal's "Measured by" has been looked at, a **Result**
line is added to the proposal: which pass marks were met, with the numbers.

A published version is never edited; a mistake is fixed by a new version.

## Publishing
The repo is private; the website is public (D-003). The site is built only from the paths in the
publishing allowlist, which the website plan defines and the founder approves. Adding a path to
the allowlist is a decision with its own file. Deploys to production need the founder's word.

## Rules
- Add tests with every change to code. A new check is shown to fail once (break the data, see it
  fail, restore). Tests never call paid services or models; use stubs.
- Commit each checked change. Never `--no-verify`. Never push without asking.
- Role agents start commit subjects with their name; general sessions use no prefix.
- Never lower a limit, disable a rule or exclude a file to get a green run. Stop and ask.
- Run the check command before handing work over.
- Change nothing outside this folder. If RingoStar, the HR agent or the link at
  `REA projects/ARC.md` need to change, describe the change and leave it to the founder.
- From other projects, take numbers and agent names only (D-003).
- Research labels every claim **[O]** observed, **[D]** derived, **[I]** inferred or **[U]**
  unknown, and cites the evidence.
- Agents running at the same time each work in their own git worktree and branch; merge one at a
  time, the second rebases and re-runs the check command.
- End every session with the end ritual (ARC layer 5). After it, when the founder finds the
  session worth a review, they type `/review` (or `/review-run` for one agent run), read the
  review, and give a rating, a fairness mark and an optional note; the record in
  `docs/reviews/` is committed (D-010, D-011). Nothing is reviewed without that command.

## Changing the rules
Agents propose changes to this file or `CODE_STANDARDS.md`; the founder approves. Each approved
change gets a decision file. This is about how this project is run; changing ARC itself is the
section above.
