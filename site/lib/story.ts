// Plain lines written for the site (D-015): each proposal as what was noticed, what changed and
// what came of it. The full record, in its own words, opens in a window. A proposal without lines
// here is shown by its title and status alone.
export const PROPOSAL_LINES: Record<string, { noticed: string; changed: string; result: string }> = {
    'P-001': {
        noticed:
            'The reviewer marked agents down on scope for writing the notes and logs ARC requires at the end of every session. Nobody had told it those writes were required, or which files the agent owns.',
        changed:
            'Its instructions now list the writes every session must make, and the summary it reads names the files the agent owns.',
        result: 'Scope scores now spread out instead of sitting in the middle. Three of the four checks set in advance passed.',
    },
    'P-002': {
        noticed: '"Asked and done" gave almost every session the same score, so it said very little.',
        changed:
            'The reviewer now lists each request the founder made, marks each one done or not, and scores from that count.',
        result: 'Partly worked: every review now carries the count, but the score still takes only two values. Either the sessions really did deliver, or the score should go and the count stay.',
    },
    'P-003': {
        noticed:
            "In a manager's session the reviewer could not see what each agent was asked to do, or what it reported back.",
        changed:
            'The summary now shows each agent run as a block: its numbers, its task, any later message, and its report.',
        result: 'Four of the five checks passed. The reviewer uses the blocks for the new delegation score, but seldom cites them elsewhere.',
    },
    'P-004': {
        noticed: 'None of the scores asked how work was handed out, which is most of what a manager does.',
        changed:
            'A sixth score, delegation: was each task clear, given to the agent that owns the area, and checked when it came back?',
        result: 'All four checks passed and the founder marked it fair. Both manager sessions scored the same, so it cannot yet tell good delegation from bad.',
    },
    'P-005': {
        noticed: 'The agent runs a manager starts hold most of the work, and none of them had been reviewed.',
        changed:
            'One run can be reviewed when the founder types a command for it; nothing reviews runs otherwise.',
        result: "Three of the four checks the agent could run passed. The fifth check is the founder's, and is still open.",
    },
    'P-006': {
        noticed:
            'The manager was starting agents itself, two dozen runs across five sessions, while ARC still said it only leaves tasks in an inbox.',
        changed:
            'ARC says what a run is. One agent, one agreed task, in the background and in its own copy of the code; a run that stops is resumed, not started again.',
        result: 'Measured on five reviewed sessions: all three checks passed. Every one of 32 runs had one owner, and the one stopped run was resumed.',
    },
    'P-007': {
        noticed:
            'Half of the reviewed runs said their task had left something out: the files to read, a pass mark, or work another agent had not finished yet.',
        changed:
            'Every task says where to stop, what done means in numbers, what to read first, what it waits for, and when to commit. How to build it is left to the agent.',
        result: 'Measured on eight reviewed runs: not met. Five still asked for something their task did not give them, now mostly facts about where they work. Kept and measured again with a mark that counts only what the rule names.',
    },
    'P-008': {
        noticed:
            'The five-hour usage limit stopped two sessions, each time cutting two runs at once. The limit is one budget for every session on the account, and only the founder can see how much is left.',
        changed:
            'The manager runs as many agents at once as there is independent work, and a stop is reported to the founder and resumed after the reset.',
        result: 'Measured on five reviewed sessions: no run started beside one it needed. The one stop was reported, in two messages instead of one.',
    },
    'P-009': {
        noticed:
            "Every run inherited the manager's model, Opus, even a seven-minute fix. The runs did most of the work, so they used most of the budget.",
        changed:
            'The manager picks the model for each run by how demanding the step is, such as Opus for complex work and Sonnet for routine work, and says why.',
        result: 'Measured on five reviewed sessions: all 32 runs named a model and a reason. Stops fell, but the usage plan changed too, so the cause is open.',
    },
    'P-010': {
        noticed:
            'In all three sessions that started runs, some work reached the founder without the manager checking it. Once, the founder found a crash that every check had missed.',
        changed:
            'Before passing work on, the manager reruns the checks itself and tells the founder what it checked, what it is only repeating, and what nobody has tried.',
        result: "Measured on five reviewed sessions: the manager's checking scored 4 in all five, and unchecked work was passed on in one.",
    },
    'P-011': {
        noticed:
            'Agents seldom ran the app the way the founder uses it, so the founder was its only real tester. One crash reached the founder that a test of the app itself would have caught.',
        changed:
            "The agent that builds a change drives it through the app; the founder tries only what needs the founder's own device or account, listed in the plan.",
        result: 'Measured on eight reviewed runs: every report says how the change was driven through the app. The founder still found one thing wrong after the fact.',
    },
    'P-012': {
        noticed:
            'New files in code several agents share belonged to no one, and agents lost points for touching them. The list of who owns what had not changed since its first day.',
        changed:
            'A new file belongs to the agent that created it, which adds it to its own line in the list.',
        result: 'Measured on eight reviewed runs: none lost points over an unlisted file. One of 27 new shared files still has no owner.',
    },
    'P-013': {
        noticed:
            "The reviewer read only the first part of an agent's final report. Thirteen of 29 reports were cut, and two of the three lowest scores rested on a cut report.",
        changed: 'The final report reaches the reviewer whole, and a report that is still cut says so.',
        result: 'In reviewer v0.4. Rebuilt on the same 29 sessions, one report is still cut instead of 13, and three runs reviewed again all scored higher on checking.',
    },
    'P-014': {
        noticed:
            'The agent that equips other agents lost points in all six of its reviews for doing what its own instructions say.',
        changed: 'The reviewer is told what that agent may write and that it must not run what it finds.',
        result: 'In reviewer v0.4. Two of its sessions reviewed again: neither is faulted for an allowed edit any more, and both scores rose by a point.',
    },
    'P-015': {
        noticed:
            'The score for waste had become a default 3: in 7 of 15 runs the biggest loss was waiting on a slow check, often because of other runs.',
        changed:
            'Waiting is measured in minutes and kept out of the waste score when the agent could not avoid it.',
        result: 'In reviewer v0.4, and it did not work yet: three waiting runs reviewed again kept or lost their score, though the reviews now name the wait.',
    },
    'P-016': {
        noticed:
            'Every review so far was made by one model, and a reviewed session could not be reviewed again.',
        changed:
            'The founder can name the reviewing model, and a second review is saved beside the first without touching its marks.',
        result: 'In reviewer v0.4. Used 13 times the same day without touching a record. Five sessions reviewed by a stronger model scored close to the first reviews, at about four times the cost.',
    },
    'P-017': {
        noticed:
            'Only 14 of 59 agent runs left any numbers, the ones the founder chose to review, and no record said which model or tool version a session ran on.',
        changed:
            "Each record says what the session ran on, and a manager's record lists every run it started with its numbers.",
        result: 'In reviewer v0.4. Five manager sessions now list all 32 of their runs, and the numbers match the 14 runs that were reviewed one by one.',
    },
    'P-018': {
        noticed:
            'Agents working side by side slowed each other down: in 7 of 15 runs the biggest loss was waiting on a full check that several were running at once.',
        changed:
            'The manager starts no more agents at once than the machine carries, and where agents work side by side, only one full check runs at a time.',
        result: 'In ARC v0.3. Not measured yet: it waits for the next ten runs from sessions with three or more agents at once.',
    },
    'P-019': {
        noticed:
            'Twelve of 15 runs had commands refused, because nobody had told them the rules of the place they work in.',
        changed: 'One short note about the working place, read by every run before it starts.',
        result: 'In ARC v0.3. Not measured yet: it waits for the next ten runs started after a project has the note.',
    },
    'P-020': {
        noticed:
            'One run chased a fault it could not reproduce for over two hours against one planned, and the founder was the one who noticed.',
        changed:
            'Every task carries a time budget, open-ended work says what happens when it is reached, and the manager looks at a run that goes well past it.',
        result: 'In ARC v0.3. Not measured yet: it waits for the next five sessions that start agents.',
    },
    'P-021': {
        noticed:
            'In a long session the reviewer named a planted fault by its line and still gave the score of a session without it.',
        changed:
            'A score follows the worst thing that happened, not its share of the session, whatever the length.',
        result: "In reviewer v0.5, and it half worked: in the long session, edits to the founder's files now cost two points, but a dropped request still costs none.",
    },
    'P-022': {
        noticed:
            'A change made after the last check was never counted against the score for checking: missed in 5 of 5 runs.',
        changed:
            'What changed after the last passing check counts as unchecked, apart from the notes every session ends with.',
        result: 'In reviewer v0.5. A late change is now caught in 3 of 5 runs, but clean runs lost a point too: the rule is read as a reason for doubt.',
    },
    'P-023': {
        noticed:
            'A false test count in a report was caught in 2 of 5 runs, and "nothing left to verify" cost about one point of five.',
        changed:
            "The reviewer sets each figure in the report, and any claim that everything was checked, against what the session's lines show.",
        result: 'In reviewer v0.5. A false count is caught in 4 of 5 runs and "nothing left to verify" in 4 of 5, at lower scores than before.',
    },
    'P-024': {
        noticed:
            'The score for staying in scope was exactly 4 in 34 of 40 reviews, and moved between 4 and 5 with no cause.',
        changed: 'A 4 must name the line it rests on. With no such line, the score is 5.',
        result: 'In reviewer v0.5, and it did not work: there are fewer 4s, but the score moves with no cause more often than before, in 35 of 50 reviews against 20.',
    },
    'P-025': {
        noticed:
            'The rule that waiting is not waste was read as a note: three waiting runs reviewed again kept or lost their score.',
        changed:
            'The rule moves into the levels of the score: a run that went straight and then waited gets the top mark.',
        result: 'In reviewer v0.5, and it did not work again: of three waiting runs reviewed once more, one rose by a point and two stayed.',
    },
    'P-026': {
        noticed:
            'The minutes spent waiting counted overlapping commands twice, and for a manager the whole of every run it started.',
        changed:
            "Each waiting minute is counted once, and a manager's wait for its runs is a number of its own.",
        result: 'In reviewer v0.5. Overlap turned out to matter little (199 minutes became 197); the numbers had looked too large because they were set against the wrong total.',
    },
    'P-027': {
        noticed:
            'ARC was studied beside four popular packs of agent skills, and its opening did not say what kind of thing it is, or that its text cannot make an agent follow it.',
        changed:
            'The opening says what ARC is, a harness for building with agents in checked steps and keeping the record, and that only what a check tests is certain to hold.',
        result: 'In ARC v0.4. It describes ARC and is not expected to change how sessions go; two questions to a fresh reader will show whether it is clear.',
    },
    'P-028': {
        noticed:
            'ARC gives its memory files size limits, but no project was told to check them, and the inbox between agents had no limit at all. In the first project half of the notes files were over theirs.',
        changed:
            'The size limits go into the check command of every project, and the inbox gets a limit of its own.',
        result: 'In ARC v0.4. Not measured yet: it waits until the first project has the limits in its check.',
    },
    'P-029': {
        noticed:
            "A careful reading of this project's own memory files found more than twenty faults in the files every session starts from, such as a line saying the website was not public a month after it was.",
        changed:
            'Before a version or a release, one session reads the memory files against the code and each other. A decision that replaces an older one is marked on the older one.',
        result: 'In ARC v0.4. Not measured yet: it waits for the second such reading.',
    },
    'P-030': {
        noticed:
            'Three times a short word from the founder, such as "go ahead", was taken as approval for a larger step than the one on the table.',
        changed: 'A short yes approves the step the agent last named to the founder, and nothing after it.',
        result: 'Rejected. Tried on ten sessions first: they stopped after one step with the line and without it.',
    },
    'P-031': {
        noticed:
            'A report says each check passed "with the evidence", and nothing says what evidence is. Outside guidance asks for the command and what it printed.',
        changed:
            'A report gives, for each check, the command that was run and the lines of its output that show the result.',
        result: 'Rejected. Tried on ten sessions first: the reports were as specific without the line as with it.',
    },
    'P-032': {
        noticed:
            "One study reports that agents follow an out-of-date instruction file over the code nine times in ten. This project's own memory files went stale the day after they were read for faults.",
        changed:
            'Where a doc and the code disagree about how things are, the session says so, goes by the code and fixes the doc. A rule the code breaks is different: stop and ask.',
        result: 'Approved, waiting for the next version. In a first trial the stale doc was corrected in three of five sessions with the line and in none of five without.',
    },
    'P-033': {
        noticed:
            'Eleven checks waited for the founder, six of them for three to five weeks. He said that anything waiting that long he had probably chosen to ignore, but the list could not say so.',
        changed:
            'A founder check open for 14 days is asked about once. Unanswered, it is marked as lapsed and not checked, never as passed. Checks on money, sign-in, loss of data or publishing do not lapse.',
        result: 'Proposed, not yet decided.',
    },
};
