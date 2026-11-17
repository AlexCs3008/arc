# The site through a first-time visitor's eyes, again · 2026-11-16

Phase F5 of the fine tuning (D-015) asks for the first walk (`research/2026-11-16-site-first-visit.md`)
to be repeated after F1 to F4, with the same three visitors and questions, on a model other than
Fable, and compared.

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown.

## How this was done

- Three agents on Claude Sonnet, with no knowledge of the repo and told not to read it, walked the
  site as built at the end of F4 plus the F5 metadata changes, from a production build running
  locally. They could only run one script that opens a page, performs clicks, key presses or
  scrolls, and saves a screenshot and the text visible on screen after each step. **[O]**
- The same three visitors as the first walk: a developer who uses AI coding tools daily (laptop,
  ten minutes), a non-programmer from product and operations sent the link by a friend (phone,
  five to eight minutes), a person who evaluates AI agents for a living (laptop, ten minutes).
  **[O]**
- The same tasks: notes after the first screen and after each page, then from memory what ARC
  is, what kind of thing the site is, who is behind it, what RingoStar is, what happens next,
  what the session reviewer is, what made them trust or distrust it; anything broken; the three
  changes they would make first. The first walk's prompts were not kept, so the questions were
  written again from its record; they may differ in wording. **[O]**
- Limits: models playing a part, one walk each, no swipe or drag. The visitors' reports and
  screenshots stay outside the repo; this file is the record.

## Then and now

| Question | First walk (W5 site, Fable) | Second walk (F4 site, Sonnet) |
|---|---|---|
| What kind of thing is it? | Unsure; "a product, then a changelog, then a data appendix" | All three: a study, not a product (sure: 60, 75 and 80 percent) **[O]** |
| Who is behind it? | None could say | All three: Alejandro Alonso R., GitHub AlexCS3008 **[O]** |
| What is RingoStar? | None could say; two guessed an audio app | All three: the author's Mac guitar-practice app, the first project on ARC and the source of the data **[O]** |
| What comes next? | None could say | All three: the author keeps working and reviewing, proposes changes, publishes versions; follow on GitHub **[O]** |
| The session reviewer | Learned late, three clicks in | All three described it from memory: a second Claude model reading a summary, six scores from one to five, three answers in words **[O]** |
| The history page | Promised ARC's history, showed the reviewer's | All three repeated that every change so far went to the reviewer and ARC is still v0.1 **[O]** |
| Evidence: what to conclude | No conclusion | All three named the plain statements of what is not known (the tour's "not known yet", the evidence page's "cannot show", the reviewer's limits) as a reason to trust the site **[O]** |

**[D]** The four questions none of the first visitors could answer (what kind of thing, who, what
RingoStar is, what next) were answered by all three this time. The aim D-015 states, that the site
reads as an ongoing study, is met for these three visitors.

## What still does not work

1. **The counts were not reconciled in one place.** **[O]** All three were tripped by 35, 31, 20,
   11, 14 and 69 appearing on different screens. **[D]** Every number was right, but the tour said
   "31 conversations" next to a figure whose legend says "20 with ARC". Fixed after the walk:
   screen one now says 35 conversations (4 before ARC, 31 with it); screen six says the 31 are 20
   the founder started and 11 agent runs, and that 69 scorecards cover 14 conversations, some
   reviewed twice.
2. **Words used before they are explained.** **[O]** charter, inbox, HR, manager (developer);
   rituals, charter, digest, scorecard, median (phone visitor); active minutes and "times the
   context filled up" (developer). Fixed after the walk: screen four says what a charter, notes
   and an inbox are; the evidence table says what active minutes and a filled context are.
   Not fixed: "manager" and "HR" on the 3D page, "median".
3. **The 3D view is crowded for a newcomer.** **[O]** All three found the faded labels behind the
   lit ones cluttered; the phone visitor found it half-hidden. **[I]** The view opens on one
   ritual, as F3 asked, but the faded names still compete. Not changed in F5.
4. **Wide tables on a phone.** **[O]** The phone visitor saw only the first column of the evidence
   tables and missed that more was to the right, despite the line saying so. **[I]** Stacking
   those tables as cards on a phone would serve this reader better. Not changed in F5.
5. **How to follow.** **[O]** All three found only the GitHub link: no feed, no "last updated", no
   date for the next step. **[U]** Whether the founder wants a feed or a dated next step is the
   founder's call.
6. **Validity, not only consistency.** **[O]** The researcher noted that the reviewer agreeing with
   itself (107 of 130) says nothing about whether it is right, and asked for the founder's marks
   beside the model's, and for the comparison that would count as evidence that ARC works. **[D]**
   Both belong to the evaluation track, not the site.
7. **Smaller things.** **[O]** The "How it works" page sat flush to the left edge at laptop width
   (fixed after the walk: the same margin as the other pages). Reviewer v0.1 is dated weeks after
   the sessions it scored (researcher); the reviews were made later, which the site does not say.
   A developer asked for a small example of an ARC project on disk.

## Not a problem with the site
- **[O]** All three reported that pressing "Next" jumped to the last screen. **[D]** The script
  clicked the first element whose text or label contained "next", which was the seventh dot,
  labelled "7: What comes next". Pressing the real Next button moves one screen at a time (checked
  in F2 at phone widths). The arrow keys worked for all three.

## Needs the founder
- **[U]** A way to follow the work besides GitHub, and whether to show a date for the next step.
- **[U]** Whether to publish how often the founder's marks agree with the reviewer, once there
  are enough.
- **[U]** Whether to add a small sample of an ARC project on disk, and a sentence on when the
  reviews were made relative to the sessions.
