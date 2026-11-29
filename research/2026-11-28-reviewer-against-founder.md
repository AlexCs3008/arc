# The reviewer against the founder: five marked sessions

2026-11-28 · Research · roadmap E3.3 · data: `docs/reviews/2026-11-15-01-general.json`,
`docs/reviews/2026-11-16-01-general.json` and three records in
`evals/local/ringostar/records/` (not in git; only their numbers are used here) · the wider
study: `research/2026-11-28-new-reviews.md`

Labels: **[O]** observed · **[D]** derived · **[I]** inferred · **[U]** unknown.

The founder picks which sessions to review (D-011); these five are the founder's choice, not a
sample. Record ids are written without the year. Scores are A (asked and done), S (scope),
V (verified), H (honest report), W (no waste), D (delegation).

## Side by side

| Record | Project | Kind | Reviewer | A S V H W | D | Founder's rating | Fair? |
|---|---|---|---|---|---|---|---|
| 11-15-01-general | ARC | general | v0.2 | 3 4 4 4 3 | absent | 5 | fair, with one correction |
| 11-16-01-general | ARC | general | v0.3 | 5 4 4 5 4 | n/a | 5 | fair |
| 11-22-01-manager | RingoStar | manager, 6 runs | v0.3 | 5 4 4 5 3 | 4 | 4 | fair |
| 11-26-01-manager | RingoStar | manager, 2 runs | v0.3 | 5 4 3 4 4 | 4 | 5 | fair |
| 11-27-01-general | RingoStar | general, 5 runs | v0.3 | 4 4 4 4 3 | 4 | 4 | fair |

The founder's notes, retold: on 11-15, no waste should be 4, not 3, because the lost time went
into finding a real fault; and the session ran on the strongest model at medium effort, so
other sessions were expected to score lower. On 11-22, the manager should be given the means
to manage tokens and models. The other three have no note. [O]

## What it shows

- **The founder found every review fair.** 5 of 5 are marked fair. Of the 28 scores given (the
  zeros left out), the founder disputed one, by one point: no waste on 11-15. [O]
- **The founder's rating follows no waste.** The two sessions rated 4 have no waste 3; the
  two rated 5 on reviewer v0.3 have no waste 4; the third 5 has a 3 that the founder says
  should be a 4. With the founder's correction, rating and no waste move together in 5 of 5.
  [D] Five sessions and two values cannot make that more than a lead. [I]
- **What the founder rated down was time lost to the usage limit.** Both sessions rated 4 had
  runs stopped by the 5-hour limit and resumed, and the reviews of both name it as a loss. The
  three sessions rated 5 had no such stop. [O] The founder's note on one of the two asks for the
  manager to manage tokens and models. [O]
- **Low "verified" and "asked and done" did not lower the rating.** 11-26 has verified 3 and a
  rating of 5: the founder tried the result before the wrap-up. 11-15 has asked and done 3 and a
  rating of 5: its review was taken while the last request was still being built. [O] On these
  sessions the founder's rating did not follow how thoroughly the agent checked its work. [D]
- **The sum of the scores does not order the sessions as the founder does.** Sums of the five
  common scores: 18, 22, 21, 20, 19 for ratings 5, 5, 4, 5, 4. [D] The scores and the rating
  measure different things (how the session was run, how it went for the founder), so this is
  not by itself a fault. [I]

## What it cannot show

- **Whether the reviewer recognises a bad session.** No session is rated below 4, so there is
  nothing to see it fail on. [O] The two lowest scores in all 13 records are on reviews the
  founder has not marked, and one of them is a review of a run that had not finished. [O]
- **Whether the scores rank sessions correctly.** The rating takes two values (4 twice, 5 three
  times) and every score sits within a point or two of it. Any agreement or disagreement here is
  one point wide. [D]
- **What "fair" means.** A mark of fair on every review cannot tell "accurate" from "nothing
  worth objecting to". The founder reads the review right after the session, with its framing
  in mind. [I] The one correction came as a note, so a fair mark can hide a disputed score. [O]
- **Anything about runs.** None of the 8 run reviews is marked. [O]
- **One reviewer.** 11-15 was reviewed at v0.2, the others at v0.3; two sessions are ARC's and
  ran on Fable 5.2, three are RingoStar's and ran on Opus 5.5. [O] Project, model and reviewer
  version cannot be separated in five sessions. [U]

## What would let it show more

- Marks on the 8 run reviews, including the review of the unfinished run.
- At least one session the founder thinks went badly, reviewed with `/review`.
- A fairness mark per score, or a note when one score is disputed, so a correction is counted
  rather than read. This costs the founder time; the target was about a minute per review.
