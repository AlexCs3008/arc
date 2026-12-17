# Karpathy topic · 2026-12-17

Date: 2026-12-17 · Topic: karpathy · Snapshot: llm-wiki ac46de1ad27f92b28ac95459c782c07f6b8c964a,
karpathy-skills 2c606141936f1eeef17fa3043a72095b4765b9c2, discussion files fetched 2026-12-17,
ARC v0.3 working copy · written by: sonnet · reviewed by: opus · resolved 2026-12-17

Two sources with one name on them. The first, the LLM Wiki gist, is written by Andrej Karpathy.
The second, a repo of four rules, is written by someone else and only says it was derived from
a post of his. They are separate ideas and this report keeps them apart.

## 1. The LLM Wiki pattern

### What the pattern is

The gist calls itself an idea file, to be pasted into an agent.

- [O] It is meant to be handed to an agent, which builds the details with the person.
  > llm-wiki/llm-wiki.md:5 | it is designed to be copy pasted to your own LLM Agent
- [O] The problem it names is that RAG finds the same fragments again for every question.
  > llm-wiki/llm-wiki.md:9 | the LLM is rediscovering knowledge from scratch on every question. There's no accumulation.
- [O] Its answer is a wiki the model builds once and keeps current.
  > llm-wiki/llm-wiki.md:11 | The knowledge is compiled once and then

### Layers

- [O] Layer one is raw sources, never changed by the model.
  > llm-wiki/llm-wiki.md:29 | These are immutable — the LLM reads from them but never modifies them.
- [O] Layer two is the wiki, owned wholly by the model.
  > llm-wiki/llm-wiki.md:31 | The LLM owns this layer entirely.
- [O] Layer three is the schema, a file such as CLAUDE.md that says how the wiki is kept.
  > llm-wiki/llm-wiki.md:33 | tells the LLM how the wiki is structured, what the conventions are, and what workflows to follow
- [O] The schema is expected to change over time, by person and model together.
  > llm-wiki/llm-wiki.md:33 | You and the LLM co-evolve this over time as you figure out what works for your domain.

### Operations

- [O] Ingest: a new source is read, discussed, summarised, and folded into many existing pages.
  > llm-wiki/llm-wiki.md:37 | A single source might touch 10-15 wiki pages.
- [O] The author ingests one source at a time and stays involved; batch ingest is allowed.
  > llm-wiki/llm-wiki.md:37 | I prefer to ingest sources one at a time and stay involved
- [O] Query: answers are written with citations, and good answers are filed back as new pages.
  > llm-wiki/llm-wiki.md:39 | good answers can be filed back into the wiki as new pages.
- [O] Lint: a periodic health check with a named list of things to look for.
  > llm-wiki/llm-wiki.md:41 | contradictions between pages, stale claims that newer sources have superseded, orphan pages with no inbound links

### The two special files

- [O] index.md is a catalogue by content, updated on every ingest and read first when answering.
  > llm-wiki/llm-wiki.md:47 | The LLM updates it on every ingest. When answering a query, the LLM reads the index first
- [O] The author says the index replaces embedding search only up to a moderate size.
  > llm-wiki/llm-wiki.md:47 | This works surprisingly well at moderate scale (~100 sources, ~hundreds of pages)
- [O] log.md is an append-only timeline, made greppable by a fixed prefix on each entry.
  > llm-wiki/llm-wiki.md:49 | if each entry starts with a consistent prefix
- [O] Search tooling is optional and comes later, when the index stops being enough.
  > llm-wiki/llm-wiki.md:53 | at small scale the index file is enough, but as the wiki grows you want proper search
- [O] The wiki is described as plain git history of markdown files.
  > llm-wiki/llm-wiki.md:62 | The wiki is just a git repo of markdown files.

### The human's part

- [O] The person almost never writes the wiki; the person sources, explores and asks.
  > llm-wiki/llm-wiki.md:15 | You're in charge of sourcing, exploration, and asking the right questions.
- [O] The stated reason it works is that the model does the bookkeeping people drop.
  > llm-wiki/llm-wiki.md:66 | Humans abandon wikis because the maintenance burden grows faster than the value.
- [O] The closing sentence splits the work in two.
  > llm-wiki/llm-wiki.md:68 | The human's job is to curate sources, direct the analysis, ask good questions, and think about what it all means.
- [O] The gist says it is abstract on purpose and everything in it is optional.
  > llm-wiki/llm-wiki.md:75 | Everything mentioned above is optional and modular — pick what's useful, ignore what isn't.

### Set against ARC's Layer 3

ARC's own text, as it stands, for the pieces the gist names:

- [O] ARC already treats the folder listing as the index for decisions.
  > arc/ARC.md:262 | One file per decision, never deleted. Listing the folder is the index.
- [O] ARC already says accumulating things are small dated files that are not read whole.
  > arc/ARC.md:16 | Things that accumulate are folders of small dated files, never read in full.
- [O] ARC already has a dated research folder with labelled, cited claims.
  > arc/ARC.md:266 | Dated topic files with labelled, cited evidence.
- [O] ARC's snapshot files are rewritten and kept short.
  > arc/ARC.md:260 | Rewritten; < 80 lines.
- [O] ARC has a size-keeping rule: move detail out of an oversized snapshot.
  > arc/ARC.md:540 | Snapshot over its limit → move detail into a log entry, decision or research file.

What each of the three adds, by comparison with those lines:

- [D] **index.** ARC has an index only by folder listing (`ls`), which the file names carry.
  The gist's index carries a one-line summary per page, so an agent can pick pages without
  opening them. ARC does not have this for `research/`, `log/` or `code-guide/`, where the only
  index is the file name. Rests on: the three ARC quotes above (262 for decisions, 16 and 266
  for the rest) and the absence of any index file in the Layer 3 table, read at
  arc/ARC.md lines 258 to 268.
- [D] **log.** Both logs are dated and can be searched in time order. The gist's log is one
  file whose entries each start with a fixed prefix; ARC's is a folder of dated files, so
  listing the folder gives the same order, and principle 2 chose folders over one growing file.
  The real difference is scope: the gist logs each operation (ingest, query, lint pass), ARC
  logs each session. The gist does not say its entries are one line; it says each entry
  starts with a prefix. Rests on: llm-wiki.md:49 and the two ARC items below.
- [O] ARC's log files are named by date.
  > arc/ARC.md:277 | Log entry `<date>-<nn>-<slug>.md`
- [O] ARC numbers entries so the latest sorts last.
  > arc/ARC.md:68 | so the latest is
- [D] **lint.** ARC has no pass that checks its memory files against each other. Its only
  lint is code lint (arc/ARC.md lines 83 to 119, grep for "lint" hits only code tooling). ARC
  does have the equivalents for single files (the 80 line cap, the check command), but nothing
  that looks for contradictions, stale snapshots or orphan files across the set. Two nearby
  things exist and are quoted below: a Supersedes field, which records a contradiction between
  decisions when the decision is written, and HR's on-request review of charters. Lint's new
  part would be a check across files at review time (STATUS, ARCHITECTURE, research). Rests on:
  grep of arc/ARC.md for "lint" and "contradict", which finds no memory-lint step.
  This is the piece that maps most directly onto a real ARC gap, since STATUS.md and
  ARCHITECTURE.md are snapshots that can silently go stale.
- [O] ARC records a contradiction between decisions when a decision is written.
  > arc/ARC.md:274 | Supersedes / Superseded by:
- [O] ARC has an on-request review that checks charters for overlap and overgrowth.
  > arc/ARC.md:497 | Review** (on request): check for overlapping or overgrown charters and propose fixes.
- [O] ARC routes research output into files by mode.
  > arc/ARC.md:175 | Research | `research/<date>-<topic>.md`, labelled and cited
- [O] ARC routes brainstorm ideas into NOTES or the roadmap.
  > arc/ARC.md:174 | Ideas into the agent's NOTES or as dated notes in the roadmap
- [D] **compounding loop (answers filed back).** ARC files answers by mode (research files,
  NOTES, roadmap notes, per the two quotes above). It has no rule for a good answer that comes
  up in a build or a quick change, and the Layer 5 end of session list has no step that files
  it. Rests on: arc/ARC.md lines 525 to 535 (end of session list) and lines 174 and 175,
  against llm-wiki.md:39.

What does not fit a software project:

- [I] Ownership of the layer is closer to ARC than first read. Like the gist, ARC lets the
  agent write its memory alone, decisions included; the founder reviews afterwards. The founder
  gate in ARC covers the constitution, not memory. The misfit is the gist's "you never write
  it" line, not the ownership. Rests on: llm-wiki.md:31, the gist's own author reviewing each
  ingest (next item), and the two ARC quotes below.
- [O] The gist's author reads and steers each ingest.
  > llm-wiki/llm-wiki.md:37 | I read the summaries, check the updates, and guide the LLM on what to emphasize.
- [O] ARC agents write decision files themselves at the end of a session.
  > arc/ARC.md:531 | Decision file for every new decision
- [O] ARC's founder gate is on the constitution.
  > arc/ARC.md:20 | Agents can propose changes to the constitution, never apply them alone.
- [I] The gist's raw layer (immutable sources, then compiled pages) fits a research folder like
  this one, where the snapshot is the raw layer. It fits less well to code, because the code is
  the source of truth and a wiki page about it can only lag behind it. Rests on: the gist's
  examples (lines 19 to 23: personal, research, book, team, competitive analysis), none of
  which is a code repository, though line 15 compares the wiki to a codebase.
- [I] Ingesting one source into 10 to 15 pages conflicts with ARC's small-context principle if
  done on every session. It would suit a dedicated research pass, not the normal session.
  Rests on: llm-wiki.md:37 and arc/ARC.md principle 1 ("Small, bounded context").

## 2. The four rules (Forrest Chang's repository)

### What the file tells the agent

- [O] The file is a short behaviour guide, with a stated cost.
  > karpathy-skills/CLAUDE.md:5 | These guidelines bias toward caution over speed. For trivial tasks, use judgment.
- [O] Rule 1, Think Before Coding: state assumptions, offer interpretations, stop when confused.
  > karpathy-skills/CLAUDE.md:12 | State your assumptions explicitly. If uncertain, ask.
- [O] It also says not to choose between readings alone.
  > karpathy-skills/CLAUDE.md:13 | If multiple interpretations exist, present them - don't pick silently.
- [O] Rule 2, Simplicity First: nothing beyond the request, and a rewrite test on size.
  > karpathy-skills/CLAUDE.md:25 | If you write 200 lines and it could be 50, rewrite it.
- [O] Rule 3, Surgical Changes: do not improve neighbouring code or style.
  > karpathy-skills/CLAUDE.md:35 | Don't "improve" adjacent code, comments, or formatting.
- [O] It separates the agent's own leftovers (remove) from old dead code (mention only).
  > karpathy-skills/CLAUDE.md:37 | If you notice unrelated dead code, mention it - don't delete it.
- [O] The test for rule 3 is traceability of each changed line.
  > karpathy-skills/CLAUDE.md:43 | Every changed line should trace directly to the user's request.
- [O] Rule 4, Goal-Driven Execution: turn tasks into checks, with test first for bugs.
  > karpathy-skills/CLAUDE.md:51 | "Fix the bug" → "Write a test that reproduces it, then make it pass"
- [O] The file ends with its own success test, as outcomes in diffs and in questions asked.
  > karpathy-skills/CLAUDE.md:65 | clarifying questions come before implementation rather than after mistakes.
- [D] The whole file is 65 lines and about 2,350 bytes, so the instruction cost per session is
  small. Rests on: file size 2357 bytes from the snapshot listing and the line numbers above.
- [D] ARC already has part of each rule. It has the scope half of surgical changes (principles
  4 and 6), the surfacing half of think-before-coding (Judgment calls, recorded choices), the
  simplicity rule and the defensive-code rule, and checkbox success criteria for rule 4. It
  lacks the line-level half of surgical changes: no drive-by edits, match existing style,
  mention dead code and do not delete it. Rests on: the ARC quotes in the next items. An
  earlier version of this report said there was no counterpart; that was wrong, my grep for
  "assum", "surgical" and "unrelated" missed these lines.
- [O] ARC limits agents to what the prompt names.
  > arc/ARC.md:21 | Agents build what the prompt names and stop there
- [O] ARC has one owner per area.
  > arc/ARC.md:19 | Agents change only what they own and hand off the rest.
- [O] ARC surfaces choices for the founder to reverse.
  > arc/ARC.md:200 | Judgment calls:** decisions made along the way that the founder may want to reverse.
- [O] ARC's default on an unclear case is to choose, record and report; the pack's is to stop.
  > arc/ARC.md:206 | If a reasonable choice exists, make it, record a decision, and list it under
- [O] The defensive-code rule.
  > arc/ARC.md:233 | Avoid overly defensive code; handle exceptions only when necessary.
- [O] ARC's starting code standards include the simplicity rule.
  > arc/ARC.md:230 | Keep it simple; don't overcomplicate.
- [O] ARC's principle 3 asks for self-run checks and a list of what was not verified.
  > arc/ARC.md:17 | Every piece of work has checks the agent runs itself

### How it is delivered, and what differs between the copies

- [O] The README offers two routes: a plugin, or the file copied into a project.
  > karpathy-skills/README.md:101 | Option A: Claude Code Plugin (recommended)
- [O] The file route is a curl of CLAUDE.md, new or appended to an existing file.
  > karpathy-skills/README.md:125 | echo "" >> CLAUDE.md
- [O] The plugin manifest points at one skill folder, and nothing else.
  > karpathy-skills/.claude-plugin/plugin.json:10 | "skills": ["./skills/karpathy-guidelines"]
- [O] The skill file has frontmatter whose description says when to use it.
  > karpathy-skills/skills/karpathy-guidelines/SKILL.md:3 | Use when writing, reviewing, or refactoring code
- [O] The Cursor rule is the same text with an always-on switch.
  > karpathy-skills/.cursor/rules/karpathy-guidelines.mdc:3 | alwaysApply: true
- [O] The Cursor guide says Cursor does not read the Claude files.
  > karpathy-skills/CURSOR.md:24 | Cursor does not read `.claude-plugin/` or `CLAUDE.md` by default.
- [O] The repository tells maintainers to keep CLAUDE.md and the Cursor rule in sync by hand.
  > karpathy-skills/CURSOR.md:28 | When you change the four principles, keep
- [O] For SKILL.md the sync is conditional.
  > karpathy-skills/CURSOR.md:28 | If the published skill/plugin text should match, update
- [D] Three copies share one body and differ only at the edges (the README restates the rules
  in its own words and adds a fourth "working" item, "Clean, minimal PRs"; the plugin delivers
  SKILL.md and is not a separate text). Checked by diff: the body
  from "## 1" to the end of rule 4 is identical between CLAUDE.md and SKILL.md. The edges:
  CLAUDE.md has a "Merge with project-specific instructions" line and the closing "working if"
  line; SKILL.md has neither the merge line nor the closing line, but links the X post; the
  Cursor file adds a title and an always-apply flag, and also has the closing line.
  Rests on: diff of the files; README.md:147 for the fourth item; SKILL.md lines 9 and 66, CLAUDE.md lines 3 and 65,
  .mdc lines 3 and 70.
- [I] This matters for how it loads. A CLAUDE.md is read at every session start; a skill is
  chosen by the model from its description and may not load for a given task; a Cursor rule
  with alwaysApply loads always. So the same words have a different chance of being in context.
  Rests on: SKILL.md:3 (description-triggered), .mdc:3 (alwaysApply), CLAUDE.md as the project
  file, and a contributor's line in the issues file (178, "affects how well the skill gets
  matched and activated"; also line 555, "the copy the Claude Code plugin actually loads"). The claim about how Claude Code loads skills is not in the snapshot; it should be
  checked against current Claude Code documentation before ARC relies on it.
- [O] A pull request in the snapshot says the skill copy had drifted from the other two.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:555 | was present in the first two and missing from `SKILL.md`
- [O] The repository says the author of the rules is not Karpathy; it is "derived from" him.
  > karpathy-skills/README.md:7 | derived from [Andrej Karpathy's observations]
- [O] The owner field names a different person from the organisation now hosting it.
  > karpathy-skills/.claude-plugin/plugin.json:6 | "name": "forrestchang"
- [O] The README opens with an advert for the owner's own product and social account.
  > karpathy-skills/README.md:3 | Check out my new project
- [D] The rule text itself never quotes Karpathy. His words appear only in the README as
  three quotations and one "Key Insight" quote, with ellipses inside them. The original post is
  not in the snapshot, so the quotes cannot be checked against it. Rests on: README lines 15 to
  19 and 136, and the snapshot manifest listing no copy of the post.

### Is there evidence that the rules change behaviour?

Said plainly: there is none in the snapshot.

- [O] The repository's own measure is a list of things to look for, not a measurement.
  > karpathy-skills/README.md:142 | These guidelines are working if you see:
- [O] EXAMPLES.md is a set of written before and after samples, with no run attached.
  > karpathy-skills/EXAMPLES.md:3 | Each example shows what LLMs commonly do wrong and how to fix it.
- [D] No file in the repository records a trial: no with-and-without comparison, no count of
  diff size, no number of questions asked, no model name or version. Rests on: reading all
  nine files of the source (CLAUDE.md, CURSOR.md, EXAMPLES.md, README.md, README.zh.md, both
  plugin files, the Cursor rule, SKILL.md). README.zh.md is a translation of README.md.
- [O] A contributor says one example is itself wrong: the "buggy" and "fixed" code are the same.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:503 | Because the two functions are identical, the test passes before and after the fix.
- [O] A second contributor made the same point and also says the claim of randomness is wrong.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:585 | the implementation shown before the fix already uses the same score/name tie-breaker
- [D] The snapshot's own EXAMPLES.md still has the flaw: the sort line shown as the starting
  code and the sort line shown as the fix are the same. Rests on: EXAMPLES.md lines 463 and
  491, which both read `return sorted(scores, key=lambda x: (-x['score'], x['name']))`. The PR
  headers (#203 closed, #196 open, lines 487 and 567 of the issues file) show the fix not
  merged.
- [O] The clone's origin/main is the April commit.
  > karpathy-skills/.git/packed-refs:6 | 2c606141936f1eeef17fa3043a72095b4765b9c2 refs/remotes/origin/main
- [O] That commit is dated 2026-04-20 and the snapshot was taken 2026-12-17.
  > MANIFEST.md:6 | 2c606141936f1eeef17fa3043a72095b4765b9c2 (2026-04-20)
- [D] If the clone was made at the snapshot date, main has not moved since 2026-04-20, so
  every later PR is unmerged and the installed text still has the broken example and, in
  SKILL.md, the missing closing line. Rests on: the three items above; whether the clone was
  taken at head or pinned is not stated.
- [O] The only number in the issues file near a "before and after" is a vendor score on the
  description text, not on behaviour.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:180 | karpathy-guidelines | 84% | 96% | +12%
- [I] That score (from a company that sells skill tooling, as the PR itself says) measures how
  well the description might trigger the skill, not whether the agent behaves differently.
  Rests on: lines 178 to 192 of the issues file, where the author says the improvement is
  "entirely in the description's discoverability" and discloses the employer.
- [U] Whether the four rules reduce diff size, rewrites or silent assumptions, for which models,
  and at what cost in speed. The file admits the cost direction (caution over speed) without
  size. Nothing in the snapshot settles it.
- [I] The rules fit the failure list in the post quotes, so they are plausible. Plausible is not
  shown. Rests on: README lines 13 to 19 matching rules 1 to 3 one to one.

## 3. What the discussion files add

Counts first. The wiki file holds 100 comments, all from 2026-04-04 and 05, the first hours
after the gist appeared. The issues file holds 40 entries, and none of them is an issue.

- [D] All 40 entries in the issues file are pull requests: 26 open and 14 closed.
  Rests on: counting the "## #" header lines (40) and their word "pull request" (40 of 40).
- [D] By title, 6 are translations, about 10 are ports to other agent tools (Codex, OpenCode,
  Copilot, Kiro, Gemini, OpenClaw, Antigravity), 6 are small repo fixes (licence, plugin path,
  stale links, the sort example), and 3 or 4 change or extend the rules themselves (#110, #182,
  #54, #178). The rest are other. Rests on: the 40 titles as listed in the file. The grouping is
  mine and approximate.
- [D] Of the 100 wiki comments, 27 contain a github.com link (25 if pasted images on
  gist.github.com/user-attachments are left out; 33 contain any web link), and many are thanks
  only. Many of the link comments are the commenter's own implementation. Rests on: splitting
  the file at its 100 comment headers and counting (an earlier line count of 33 counted lines,
  not comments) and reading all 100 comments.

### Problems and objections, wiki comments

All "a commenter says"; none is verified.

- [O] A commenter says the risk is the sentence that the model owns the wiki, because errors
  in synthesis pile up unseen, and suggests citations, diffs instead of overwrites, and lint
  that looks for unsupported claims.
  > discussion/llm-wiki-comments-first-100.md:397 | the risky sentence is effectively “the LLM owns this layer entirely.”
- [O] A second commenter, who says they ran the pattern in production for weeks, says the same
  in other words.
  > discussion/llm-wiki-comments-first-100.md:547 | The LLM can synthesize without citing, and you won't notice unless you look.
- [O] A commenter who says they have done this for a while says two things break first: queries
  past a few hundred pages, and structure that grows by itself.
  > discussion/llm-wiki-comments-first-100.md:650 | Once you're past a few hundred pages you want to ask your wiki things.
- [O] A commenter says it is just persistent context, which a global and local AGENTS.md
  hierarchy already provides, but likes the lint idea.
  > discussion/llm-wiki-comments-first-100.md:193 | a well-organized, global+local AGENTS.md hierarchy + skills system already serves this purpose pretty well.
- [O] Several questions are put in the first 100: where it starts to fail, when to create a
  page versus edit one, how to prune, and how it scales. Other commenters, not the author,
  answer some in their own words: where it fails (queries past a few hundred pages, structure
  that grows by itself, at lines 648 to 654) and scale (539). Only "new page or edit" has no
  answer in the first 100.
  > discussion/llm-wiki-comments-first-100.md:32 | What's the failure mode? Where does it start fighting you?
  > discussion/llm-wiki-comments-first-100.md:35 | How do you decide when to create a new page vs edit an existing one?
  > discussion/llm-wiki-comments-first-100.md:275 | Do you have any rules on periodic cleaning and pruning of the artifacts so they don't get unwieldy?
- [U] Whether the gist's author answered those questions. The file gives no commenter names
  and holds only the oldest 100 comments, so a reply by him cannot be seen either way.

### Variations commenters say worked

- [O] A commenter describes a per-project `.brain` folder with an index, architecture,
  decisions, changelog and deployment files, read before and updated after each change, not
  committed. They say the changelog saved hours. This is close to ARC's own Layer 3.
  > discussion/llm-wiki-comments-first-100.md:63 | read .brain before making changes. update .brain after making changes. never commit it to git.
- [O] A commenter suggests a TL;DR at the top of each page so the agent decides whether to
  read on, and says it saves tokens.
  > discussion/llm-wiki-comments-first-100.md:285 | adding a TLDR at the top of your wiki articles helps both humans and LLMs.
- [O] The production-use commenter gives a token budget by level for what is read.
  > discussion/llm-wiki-comments-first-100.md:539 | L0 (~200 tokens, project context, every session), L1 (~1-2K, the index, session start)
- [O] The same commenter's rule: every task yields a second output, the wiki update.
  > discussion/llm-wiki-comments-first-100.md:543 | Output two is updates to the relevant wiki articles.
- [O] A voice-memo builder says the model must be editor, not writer, with gaps marked and not
  filled, and links made by script, not by the model.
  > discussion/llm-wiki-comments-first-100.md:509 | every sentence must trace to something the user actually said.
- [O] A commenter proposes that each concept page gets a section of counter-arguments.
  > discussion/llm-wiki-comments-first-100.md:661 | it must generate a hidden section called ## Counter-Arguments & Data Gaps.
- [O] A trading-tool builder says a template fallback is needed since LLM calls fail, and that
  about 400 characters of injected wiki context was the right size for them.
  > discussion/llm-wiki-comments-first-100.md:620 | Template fallback is non-negotiable. LLM APIs fail; your knowledge base shouldn't.
- [O] One commenter runs a nightly scheduled prompt for a project knowledge base, and says it
  seems to be off to a good start; no result yet.
  > discussion/llm-wiki-comments-first-100.md:528 | I have scheduled a prompt to have Claude Code work on the knowledge base every night.
- [O] One commenter claims a gain with no method, while linking their own memory skill.
  > discussion/llm-wiki-comments-first-100.md:262 | persistent memory. 2-3x savings.
- [I] The measured material is thin: besides that "2-3x savings" claim, which is promotion and
  not measurement, the only numbers are counts of the commenters' own systems (70 voice memos
  into 100 nodes, 169 nodes) and sizes (400 characters, token levels), none a comparison
  with and without. Rests on: reading all 100 comments; the numbers at
  lines 505, 511, 539 and 620.

### Problems and variations, the rules repository

All "a contributor says". These are pull request bodies, cut at 3,000 characters, with no
comment threads included.

- [O] A contributor says the guidelines are ignored without enforcement and adds hooks:
  advisory warnings for 200 line writes, suppression markers, and a verification list at stop.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:376 | without enforcement, the LLM can and will ignore them.
  The claim is not backed by data in the PR text. The PR is open with 2 comments.
- [O] A contributor wants a skill for "split or not", saying models tend to put everything in
  one diff.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:257 | LLMs tend to implement everything in a single diff
- [O] A contributor adds that the four rules say how to write code but not how much to take on,
  and offers an example of 1,390 lines over 8 files in 3 packages. This is an invented
  example in a PR, not a measured one.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:271 | produces 1390 lines across 8 files in 3 packages
- [O] Another PR extends the rules to six, adding architecture and code-level discipline.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:115 | Expand CLAUDE.md with two new major sections
- [O] A PR author who ran the rules over the repo itself reports finding drift between copies
  and an orphaned examples file.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:541 | found by running the repo's own four principles over the repo itself
- [O] Another PR adds scenario tests for a port, as a markdown list of cases, with no results.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:141 | Scenario-driven tests to validate that the OpenClaw stack preserves the original behavioral intent.
- [I] The pull request traffic is mostly about reach (more tools, more languages), not about
  whether the rules work. Rests on: the grouping above, where about 16 of 40 are translations
  or ports and one (PR #201) reports using them as a review lens on the repo, and none measures their effect.
- [I] The ports and the "keep in sync by hand" instruction show the cost of one text in many
  formats: CURSOR.md requires two copies to match and makes the third optional, and PR #201
  (August) found the third different; when it diverged is unknown. ARC would meet the same cost if it shipped
  the same rule in CLAUDE.md, a skill and a charter. Rests on: CURSOR.md:28 and issues file 555.

### Things in the snapshot that talk to agents

- [O] The gist's first comment lines include an instruction aimed at an agent.
  > discussion/llm-wiki-comments-first-100.md:8 | now claude, pls read:
- [O] One comment is written as a rule set with a warning to the reader to take it seriously.
  > discussion/llm-wiki-comments-first-100.md:392 | it is important, very importatnt.
- [O] One comment is an advert offering free credits for a DM.
  > discussion/llm-wiki-comments-first-100.md:321 | build a knowledge base with it and DM us, we are giving free credits.
- [O] The gist itself is written to be given to an agent. It was read as data and not followed.
  > llm-wiki/llm-wiki.md:5 | it is designed to be copy pasted to your own LLM Agent

## 4. The topic as a whole

### The strongest idea

[I] The strongest idea is the lint pass together with filing answers back. The index and the
log are things ARC already has in some form. A scheduled check that reads the memory files
against each other and reports contradictions, stale claims and orphans is new for ARC, and it
is cheap to describe. Rests on: section 1's comparison (no memory lint in ARC) and the
commenter at line 195 of the discussion file, who says lint is the part they like, and the
commenter at lines 401 to 406, who would widen lint to stale and unsupported claims.

Second place: the closing test of the four rules, "every changed line should trace to the
request". [I] A reviewer who has the request can apply it to a diff. PR #54 (open) scripts
only proxies for it: suppression markers, whitespace-only changes, removed comments, large
writes. A script cannot know the request. Rests on: CLAUDE.md:43 and the PR #54 text.
- [O] What the PR #54 hook checks.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:383 | Warns on suppression markers (`eslint-disable`, `@ts-ignore`, `# nosec`), whitespace-only diffs, and comment removal

### What evidence the authors give that it works

- [O] The gist author's evidence is his own use, not a result.
  > llm-wiki/llm-wiki.md:15 | In practice, I have the LLM agent open on one side and Obsidian open on the other.
- [O] The gist gives one size claim: the index works at around 100 sources.
  > llm-wiki/llm-wiki.md:47 | This works surprisingly well at moderate scale
- [O] The gist names a scale limit: search is needed as the wiki grows.
  > llm-wiki/llm-wiki.md:53 | at small scale the index file is enough, but as the wiki grows you want proper search
- [O] The gist names an image limit.
  > llm-wiki/llm-wiki.md:58 | Note that LLMs can't natively read markdown with inline images in one pass
- [D] The gist has no measurement and no failure report. The limits it states from use are the
  index size, search after that, and images. Rests on: reading llm-wiki.md in full (75 lines).
- [D] The rules repository has no measurement either (section 2). The commenters' reports
  (section 3) are anecdotes from strangers, several promoting their own tools.

### What it would cost ARC to try

- [I] **Memory lint (the gist's third operation).** Touches `arc/ARC.md` Layer 3 (one new
  row or rule: "a lint pass checks STATUS, ARCHITECTURE and open decisions for contradictions
  and stale claims") and Layer 5 (a ritual, probably at end of a milestone). Needs a proposal
  per D-002. Cost: one section of a few lines plus an agent prompt or a script in `scripts/`.
  Can be tried first with no ARC change, by running it once by hand on this repo and reading the
  result. Rests on: arc/ARC.md:262 and 541 and the CLAUDE.md note that ARC changes go through
  proposals.
- [I] **Index with one-line summaries.** Touches Layer 3, either for `research/` and `log/`
  or as a generated file. Cost: low, but it adds a file that can go stale, which is the very
  problem lint targets. Rests on: ARC principle 2 ("Snapshots are rewritten") and the
  commenter's TL;DR idea (line 285), which would be an alternative with no extra file.
- [I] **Filing answers back.** Touches Layer 5 end of session list, one line. Cost: very low.
  Risk: more files, in a system that stresses small bounded context. Rests on: llm-wiki.md:39.
- [I] **The four rules.** Most overlap with ARC in part (see section 2). New to ARC is the
  line-level half of surgical changes, and the stop-and-ask default of rule 1, which reverses
  ARC's.
- [O] ARC runs agents in the background, where nobody watches them.
  > arc/ARC.md:336 | It runs in the
- [I] The cheapest trial follows.
  The cheapest trial is two lines added to the starting CODE_STANDARDS set (arc/ARC.md around
  lines 228 to 235): "every changed line traces to the request" and "list your assumptions in
  the run's report". Rule 1's "stop and ask" is left out on purpose: it conflicts with ARC's
  "make a reasonable choice, record it" and with background runs, so a trial of it would need
  a proposal that says which rule wins. Cost: low for the two lines. Whether they help is unknown (section 2), so any trial should
  measure something: diff size, questions asked, rewrites, on a set of sessions, before and
  after. Rests on: the absence of evidence in section 2 and ARC principle 3.

I do not recommend more than this. The evidence supports trying a lint pass and a measured
trial of two rules. It does not support adopting the whole pattern or the whole file.

## Limits

- [U] The original Karpathy post on the coding failures is not in the snapshot. Whether the
  README quotes are faithful, and whether the four rules follow from the post, cannot be told.
- [U] Whether either idea works in practice: no measurement in either source.
- [U] The gist has one revision. The comment file gives no commenter names, so whether
  Karpathy replied to the objections cannot be seen either way.
- [U] The issues file is labelled "top 40 by comments" but holds 8 entries with no comments and
  is not sorted by comments (first entries have 5, 4, 3, 3, 5, 4, 6, 0). So it may not be the
  40 most discussed items, and "no issues" may come from how it was fetched, not from the repo.
  Rests on the next item.
- [O] A zero-comment entry sits inside the file.
  > discussion/karpathy-skills-issues-top-40-by-comments.md:97 | #118 · pull request · closed · 2026-04-29T10:40:46Z · comments 0
- [U] The wiki comments are the oldest 100 of a larger thread. They are the first hours of
  attention, which favours thanks and self-promotion. Later, more considered comments are absent.
- [U] The issues file has pull request bodies cut at 3,000 characters and no comments, so the
  discussion inside each PR (where objections would sit) is not seen.
- [U] How Claude Code loads a plugin skill compared with a CLAUDE.md. Not in the snapshot;
  check current documentation before a design depends on it.
- [I] The grouping of the 40 pull requests by title is approximate and mine. The counts are
  rough.

## Disputed

One part of one finding is held, with reasons. Everything else in the two reviews was accepted;
see `out/resolution.md`.

- **Item:** whether the pruning question is answered in the first 100 comments (review B,
  finding 10). Why I hold: line 301 is a commenter's own product that dedupes duplicate data
  across databases, not a rule for pruning wiki pages, so it is an adjacent practice and not
  an answer to the question asked.
- [O] Report's side: the pruning question is put, and no comment gives pruning rules.
  > discussion/llm-wiki-comments-first-100.md:275 | Do you have any rules on periodic cleaning and pruning of the artifacts so they don't get unwieldy?
- [O] Reviewer's side: a comment at line 301 mentions deduping.
  > discussion/llm-wiki-comments-first-100.md:301 | i also added indexed cold storage and weekly deduping
