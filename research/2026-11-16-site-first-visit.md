# The site through a first-time visitor's eyes · 2026-11-16

Asked by the founder before the fine tuning of the website: imagine a new visitor who knows
nothing, walk the whole site, and report what they understand of ARC, how the story holds
together, and what to change. The founder's aim for the site: it should be understood as an
ongoing study of how AI agents perform and how to improve that, through a standard way of
working called ARC.

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown.

## How this was done

- Three agents, each started with no knowledge of the repo and forbidden to read it, walked the
  site as it stood at commit d2a4db1, running locally. They could only open pages, read the
  visible text, look at screenshots and press buttons, through one small script. **[O]**
- The three visitors: a developer who uses AI coding tools daily (laptop, ten minutes); a
  non-programmer from product and operations, sent the link by a friend (phone, five to eight
  minutes); a person who evaluates AI agents for a living and distrusts claims without numbers
  (laptop, ten minutes).
- Each wrote notes after the first screen, after each page, and then answered from memory what
  ARC is. Between them they opened every menu page, two reviewer and proposal pages, and pressed
  the ritual buttons.
- Limits: the visitors are models playing a part, not people. They could not drag the 3D scenes or
  swipe, so "cut off on a phone" means not visible at 390 wide with no hint that it scrolls. One
  walk per visitor. Their full reports are not kept in the repo; this file is the record.
- "Visitors" below means all three unless one is named. What a visitor reported is **[O]** (it is
  what the walk produced); what follows from it is **[D]**.

## What the visitors understood

- **[O]** All three could retell the idea from memory: a software project run like a small company,
  the human as founder, short files for rules, plan and memory, agents that each own one area, a
  manager and an HR agent. The metaphor works.
- **[O]** All three worked out that a "session reviewer" is a model that scores a finished session,
  and that changes are made through written proposals with a result. Each learned this late: the
  developer and the phone visitor only on the reviewer's own page, three clicks in.
- **[O]** None could say who is behind the site, what RingoStar is, or what happens next. Two
  guessed RingoStar is an audio app from the agent names.
- **[O]** Asked what kind of thing it is, the answers were: "a method, written by one person for
  their own use, that is being studied as it goes" (developer); "a method with a small research
  study attached; it feels like a personal project; guessing" (phone); "it presents a product, then
  a changelog, then a data appendix" (researcher). None was sure.

## Main findings

### 1. The site reads as a product, and never says it is a study
- **[O]** All three called the first screen marketing or a product launch. The headline is a command
  ("Run every project like a small organization") with no reason given.
- **[O]** The research question appears in one place: the second sentence of the reviewer's prompt
  ("The purpose is to learn whether the way the project is organized (called ARC) is helping, so an
  honest low score is worth more than a kind one"). The developer and the researcher both said this
  is the clearest statement of the project on the site.
- **[O]** The first screen does not say "Claude Code", "AI" or "software". The phone visitor did not
  know whether "project" meant software until the second page.
- **[D]** The aim the founder states for the site is the one thing the site does not say.

### 2. Two stories that are never joined
- **[O]** Story one: a way to organise a Claude Code project (home, architecture, the text). Story
  two: a grader is being built to find out whether it helps (history, evidence). The second starts
  in the middle and its beginning is on a deep page.
- **[O]** The session reviewer first appears on the home page as a version card titled "Manager
  sessions: agent runs as blocks, a delegation score, one run reviewed on request". All three
  understood nothing in that line. The reviewer has no menu entry.
- **[O]** Nothing says why ARC was needed. No page names what goes wrong without it.
- **[O]** Nothing says what comes next, who is doing this, or how to follow it.

### 3. History promises ARC's history and shows the reviewer's
- **[O]** The page is titled "How ARC got here, one reason at a time". ARC has one version and no
  proposals; all five proposals and three of four versions belong to the reviewer. All three
  visitors noticed and were surprised; the researcher called it the largest gap between what the
  site claims and what it shows.
- **[D]** The true state is respectable and should be said in those words: the measuring tool comes
  first, and ARC's own text has not changed yet.
- **[O]** Proposals are printed in working language: file paths nobody can open, "the digest",
  "OWNS block", "[R] label", "pass marks", session ids. All three stopped reading inside the first
  or third proposal.
- **[O]** Results refer to pass marks "(a)" to "(d)" while the list that defines them is folded shut
  under "Measured by".

### 4. Evidence is trusted, but gives no conclusion
- **[O]** All three said the evidence page raised their trust: its title, "these columns describe;
  they do not compare", the count under every number, "these are its scores, not the founder's".
- **[O]** All three left without knowing what to conclude. The before and with table shows 54.5
  minutes against 10 and $11.30 against $2.01; the eye reads a win and the text says not to.
- **[O]** The reviewer's score table compares reviewer versions on the same sessions. Scope rises
  3.0, 3.5, 3.7 because the rubric changed, not the work; two visitors first read it as improvement.
- **[O]** The 35-row table was skipped by all three. On the phone it is nearly half the page.
- **[O]** The researcher wanted, and did not find: the spread of scores, how often two runs agree
  exactly, how the ten trial sessions were chosen, any human marks beside the model's, and a line
  saying that a Claude model is grading Claude sessions.

### 5. The full text is the main button and the worst first read
- **[O]** "Read ARC v0.1" is the bright button on the home page. It leads to 16 screens on a laptop
  and 24 on a phone, with no contents list, opening with a note about the file's archive history
  ("D-001", "RingoStar", "first manager hire").
- **[O]** The developer read the principles and the layout and called them the best parts; the
  phone visitor stopped at screen 3 of 24. Redaction marks ("[removed: a path in a private repo]")
  read as damage.

### 6. The architecture page is the best explanation, hidden behind its default view
- **[O]** All three said playing a ritual was the clearest moment of the visit: one step, one lit
  line, one sentence. The phone visitor first understood what ARC does day to day from the rituals
  written out as steps at the bottom of that page.
- **[O]** Before a button is pressed the scene is "a hairball" of about forty grey lines. On a laptop
  the lower layers are below the fold; on the phone the ritual caption appears below the fold, so
  pressing a button seems to do nothing, and the actor labels overlap.
- **[O]** The "What moves" list (about 37 lines) was skipped by all three.

### 7. Words used before they are explained
- **[O]** On the home page alone: session, briefed and narrow, commit, the file names, role agents,
  hired by HR, roster, rituals, handoff, session reviewer, manager sessions, delegation score,
  proposal, baseline, and ARC itself (is it an abbreviation?).
- **[O]** Elsewhere: RingoStar, D-001, the digest, pass marks, scorecards, general session, agent
  run, "times the context filled up", Sonnet and Haiku, REA.
- **[O]** The hero paragraph explains its words in brackets ("a constitution (how we work)"); the
  phone visitor named this the right voice. The six layer cards below it go back to file names.

### 8. Things that look broken or do not add up
- **[O]** Home, 3D stack: layer labels cut at the right edge. Seen by all three, and by this session.
- **[O]** History and evidence on a phone: every table and the timeline strip are cut at the right
  edge with no hint to swipe.
- **[O]** Home on a phone, from "The layers" down: text sits against the screen edge with no margin
  (phone visitor; not checked by this session).
- **[O]** Small mismatches a careful reader counts: "one to five" on evidence against "0 to 5" on
  history (both seen by this session); 7 agents in the tile against eight rows in the table below
  it; 19 scorecards for v0.3 against 20 elsewhere, unexplained; "three of four" marks followed by
  five items in P-005 (researcher; not checked by this session); "ARC v0.1" in the footer of pages
  about reviewer v0.3; no highlight on the current menu item; no way back from a proposal page.
- **[O]** A round "N" badge on every page and a red "2 Issues" badge on the architecture page. Both
  are the development overlay of the local server and will not exist on the deployed site. **[D]**
  The two issues behind the red badge, read from the browser console by this session: a warning
  that `THREE.Clock` is deprecated in favour of `THREE.Timer`, and a React error, "Attempted to
  synchronously unmount a root while React was already rendering", from the 3D scene. The second
  is worth fixing when the scene is reworked. **[O]**

## What to keep
- **[O]** The organisation metaphor and the hero paragraph's plain voice.
- **[O]** The honesty of the evidence and proposal pages. Every visitor named it as the site's best
  quality.
- **[O]** The proposal format: observation, change, expected effect, measured by, result.
- **[O]** The ritual playback, and the rituals written as short numbered steps.
- **[O]** The timeline strip at the top of history, and the four number tiles on evidence.
- **[O]** Short pages: home, evidence and a single proposal were each judged the right length.

## Proposed changes

Each is **[D]** from the findings above and from `research/2026-11-16-site-references.md`.

1. **Open with the study.** The first screen states the question, the state of the work and who is
   doing it, in the plain voice of the evidence page. For example: the question (does running a
   Claude Code project like a small organisation make the agents' work better, and how would we
   know?), the state (one project, 35 conversations, the scoring tool still being tuned, no
   conclusion about ARC yet), the author. The slogan becomes the name of the idea, not the pitch.
2. **One story, in order, moving sideways.** The home page becomes a tour of about seven screens:
   the question; the problem; the idea in one picture; a day with ARC (the rituals); how it is
   checked (the reviewer); what is known and not known so far; what comes next and how to follow.
3. **Introduce the reviewer and give it a place.** One sentence where it first appears, and its own
   page and menu entry: what it is, what it sees and cannot see, its six scores, which model runs
   it, what it costs, its limits.
4. **Tell the truth about the history in its title.** Say that the measuring tool came first and
   ARC's text is still v0.1. Each proposal shows three plain lines (noticed, changed, result) with
   the full record in a window.
5. **Give evidence its two lists.** "What this shows" and "what it cannot show yet", in words, above
   the numbers. One line under the score table saying the rubric changed, not the sessions. The 35
   rows fold away or leave; one session's numbers open in a window.
6. **Plain words first, file names second.** Every layer card says what the layer is for; the file
   names sit beneath in small type. Each of ARC's nouns is explained where it first appears.
7. **The full text in a window, with a map.** The original text of every version stays readable in
   full, opened over the page, with a contents list and the archive note moved below it. The main
   button no longer leads there.
8. **Architecture opens on a ritual.** The scene starts with one ritual lit instead of every line,
   fits one screen with its caption, and the long lists fold away.
9. **Reorder the menu for a reader.** The story, how it works, the reviewer, evidence, changes; the
   full text reachable from each.
10. **Fix what looks broken**: the clipped labels, the phone tables and margins, the mismatched
    numbers and scales, the current-page highlight, back and next on proposals.

## Needs the founder
- **[U]** Whether the site names its author, and how a visitor follows the work.
- **[U]** One sentence on what RingoStar is. Today only its numbers and agent names are public
  (D-003, D-012); describing it is new public content.
- **[U]** The problem ARC answers, in the founder's words: what was going wrong before it.
- **[U]** What comes next. The roadmap is not on the publishing allowlist, so a "next" section is
  either new hand-written text or a new allowlist decision.
- **[U]** Whether the research notes that proposals cite may be published, or are marked as private.
