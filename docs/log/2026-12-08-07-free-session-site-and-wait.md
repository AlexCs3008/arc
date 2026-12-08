# 2026-12-08 · 07 · A free session: the architecture view at v0.3, and a way to be woken

**Asked:** the founder gave 45 minutes of free choice: the site's wording, its look, addons, or
research close to the work.

**Done:**
- The site's "How it works" view modelled ARC v0.1; it now models v0.3
  (`site/model/architecture.json`). New: the app path (layer 0), `RUNS.md` (layer 4), seven
  lines between them, and a seventh ritual, "The manager runs an agent", in eight steps from
  "start the agents" to what the manager tells the founder. "The manager hands out work" now
  quotes the v0.3 sentence (two ways to hand a task over), and "Every change is checked" gains
  the app path. Every quote is checked against the v0.3 text by `scripts/site-content.mjs`.
- Home page, screen 6: the sentence ended "ARC's own text is still v0.3", written when no
  proposal had touched ARC. It now says how many changes went to the reviewer and how many to
  ARC's text. The lede of the changes page says the same in words.
- `scripts/run-status.mjs --wait [times]`: looks once a minute and ends when a run with no
  report is past 1.5 times its budget, or when every run has reported. It answers the weakness
  named when P-020 was discussed: nothing woke the manager at the budget. A run counts as ended
  also when its result reached the manager without a handed-back report.

**Checked:** 71 script tests and 31 site tests pass; the site builds; the built pages were
read as HTML (the new ritual with its eight steps, 28 nodes, 44 lines).

**Not verified:**
- The 3D scene with the two new nodes was not looked at: the browser extension was not
  connected. Layer 4 now has six nodes, as layer 3 already had.
- `--wait` on runs that are working: only a finished session was at hand. That a background
  command's end wakes the session that started it is from the tool's own description in this
  version of Claude Code, not yet checked against the documentation; ARC's text does not
  depend on it.
- A run that hangs without steps does not add active minutes, so `--wait` does not see it.

**Seen, not done:** the public numbers (35 conversations, 14 scored) are older than the 40
records now held; refreshing them changes what is public, so it waits for the founder.
Nothing pushed or deployed.
