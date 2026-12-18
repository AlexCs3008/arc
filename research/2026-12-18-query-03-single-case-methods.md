# q03: single-case (n-of-1) methods and what they mean for ARC

Snapshot: `research/local/queries/src` (source copies, not in git) · part of `research/2026-12-18-first-eight-queries.md`

Date: 2026-12-18 · Query: `single-case experimental design n-of-1 methodology software process improvement` ·
written by a Sonnet agent, not reviewed. Several full texts (CENT, Dallery, Manolov, the Springer paper) were
blocked; for those only abstracts were read.

## Answer
1. The methods exist and are mature in education and psychology. The WWC standards give concrete rules:
   an AB comparison does not count as a demonstration; ABAB needs 4 phases of 5 points; multiple baseline
   needs 3 staggered series (6 phases).
2. Medicine's n-of-1 trial adds random order of conditions, washout, and time-series analysis with
   autocorrelation. It suits reversible, quick-acting treatments only.
3. ARC's setting fits neither fully: a rule change that edits memory files or the process is usually not
   reversible and carries over. Multiple baseline (staggered start across settings) is the design the
   sources recommend when reversal is not possible.
4. Applied to software: a few papers (single-developer TDD study, Java readability n-of-1 trials);
   none found on process rules or agent harnesses.
5. Second project use [I]: stagger the same rule change across two projects (and across behaviours inside
   one project), fix the outcome and its recording in advance, and record at least 5 points before each change.

## What the sources say
- [O] A single-case design must replicate the effect by reversal, alternation or staggered start.
  > q03/wwc.txt:58 | • Introduction and withdrawal (i.e., reversal) of the independent variable (e.g., ABAB
  > q03/wwc.txt:62 | • Staggered introduction of the independent variable across different points in time
- [O] Choice follows reversibility: if the outcome will not reverse, use multiple baseline.
  > q03/wwc.txt:68 | then an ABAB reversal design would not be appropriate, whereas a multiple baseline design across cases would be appropriate.
- [O] Randomization is allowed but rare in this field; structure and replication carry the inference.
  > q03/wwc.txt:116 | randomization in structuring experimental SCDs, these applications are still rare. Unlike most
- [O] Minimum standard: three attempts to show an effect; a simple AB design does not qualify.
  > q03/wwc.txt:538 | • The study must include at least three attempts to demonstrate an intervention
  > q03/wwc.txt:547 | designs not meeting this standard include AB, ABA, and BAB designs.10
- [O] Phase lengths: reversal needs four phases with 5 points each; multiple baseline six phases with 5 points (3 points
  "with reservations").
  > q03/wwc.txt:552 | a minimum of four phases per case with at least 5 data points per phase.
  > q03/wwc.txt:569 | - To Meet Standards a multiple baseline design must have a minimum of six
- [O] Multiple baseline: three repetitions is the minimum, four or more preferred; staggering is the source of inference.
  > q03/wwc.txt:252 | intervention across time). The minimum number of phase repetitions needed to meet the standard
  > q03/wwc.txt:253 | advanced by Horner et al. (2005) is three, but four or more is recognized as more desirable (and
- [O] The three-demonstration rule is a convention, not a derived threshold.
  > q03/wwc.txt:555 | The three demonstrations criterion is based on professional convention (Horner, Swaminathan, Sugai, &
- [O] Visual analysis uses six features: level, trend, variability, immediacy, overlap, consistency.
  > q03/manolov2022.txt:2 | Immediacy is one of six data aspects (alongside level, trend, variability, overlap, and consistency)
  > q03/wwc.txt:676 | “Immediacy of the effect” refers to the change
  > q03/wwc.txt:677 | in level between the last three data points in one phase and the first three data points of the next.
- [O] Two-phase designs alone cannot show a causal relation; unless part of a multiple-baseline schedule.
  > q03/manolov2016.txt:2 | unless they are part of a multiple-baseline schedule, such designs do not allow demonstrating a causal relation between the intervention and the behavior
- [O] Recommended structured visual analysis plus a small-series effect measure (non-overlap of all pairs, NAP; slope and level change).
  > q03/manolov2016.txt:2 | we focus on the non-overlap of all pairs and the slope and level change procedure
- [O] Medicine's n-of-1 trial randomises the order of conditions and suits only reversible, quick effects.
  > q03/gov.txt:38 | The most rigorous of this type of study is an N-of-1 trial.
  > q03/gov.txt:40 | intervention takes more time than a typical treatment period to produce an effect (slow onset effect)
  > q03/gov.txt:41 | intervention produces a change that remains for some time after the intervention stops (carry-over effect)
- [O] Power depends on number of observations, and data must be modelled as a time series with autocorrelation.
  > q03/gov.txt:45 | of N-of-1 studies depends on the number of observations rather than the number of participants.
  > q03/gov.txt:48 | You will need to analyse the data using models that account for autocorrelation, either as single cases or combined in a multilevel analysis.
- [O] A reporting standard exists for n-of-1 trials (CENT 2015).
  > q03/cent.txt:2 | CENT provides additional guidance for 14 of the 25 items of the CONSORT 2010 checklist
- [O] Software: a single-case and small-n industrial study of a development practice used non-overlap measures and found small effects.
  > q03/madeyski.txt:22 | We observed reduced variance and trimmed means of the RTG time in CTDD in comparison to TDD.
- [O] Software: two randomized n-of-1 trials on one subject (9,600 observations) found a small effect, and the authors argue the design is cheap.
  > q03/hanenberg.txt:2 | The results are based on 9,600 observations (one N-of-1 trial with eight replications).
- [D] ARC's current pass mark ("in the next 8 reviewed runs, at most 1 ...") is a two-phase AB comparison with an unfixed
  baseline; by these standards it cannot show a cause, only a change. Rests on the WWC AB statement and the brief.
- [I] A rule change in ARC is mostly irreversible (memory and habits persist), so ABAB and randomized crossover
  are poor fits for most proposals; multiple baseline across projects fits best. Rests on gov.txt:41 and wwc.txt:68.
- [I] Rules that act per session and leave no trace (a prompt line, a hook) could be alternated by random session
  assignment, a randomized alternating-treatments design; the founder choosing reviewed sessions would break it.

## What it would change in ARC, if anything
Scope: every project, as a rule for how proposals are judged; the choices stay with each project.
- Proposals say the design: AB (weak, label as such), multiple baseline across projects/settings, or alternating
  by random session. Today's pass marks would be labelled AB.
- Fix the outcome measure and a baseline of at least 5 recorded points before the change; when a second project
  exists, start the same change there later than in the first, not on the same day.
- Reviewed sessions should be chosen by a rule or at random, not by the founder, or the review is selective.
- Report with plotted series, level, trend, variability, immediacy, overlap, consistency, and NAP, not only a count against a pass mark.
- Do not claim causes from one project; say "change observed".

## How good the evidence is
- WWC standards: official US education standards document, first-hand; an early pilot version (a later version exists
  and thresholds may differ, not checked). Thresholds are conventions.
- gov.uk guidance: official health-evaluation guidance, secondary, reliable.
- CENT, Dallery, Manolov: peer-reviewed; read as abstracts only.
- Madeyski and Hanenberg: two software papers, authors' own reports; tiny samples, tasks far from agent harnesses.
  Neither is a process-rule study. No marketing suspected.

## Not found
- Any application of single-case designs to rules or process of AI-agent work, or to developer teams' process
  changes, in several searches.
- Text of CENT's randomization and washout items (blocked).
- A rule for how many reviewed sessions are enough for a multiple baseline with noisy outcomes (power for small series).

## Limits
Seven searches and fetches; four full texts blocked, so those claims are abstract-level. The WWC file is an older
version. Software-engineering literature was sampled through two search hits, not surveyed. Fit to ARC is my inference.
