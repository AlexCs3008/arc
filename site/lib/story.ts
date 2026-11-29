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
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-007': {
        noticed:
            'Half of the reviewed runs said their task had left something out: the files to read, a pass mark, or work another agent had not finished yet.',
        changed:
            'Every task says where to stop, what done means in numbers, what to read first, what it waits for, and when to commit. How to build it is left to the agent.',
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-008': {
        noticed:
            'The five-hour usage limit stopped two sessions, each time cutting two runs at once. The limit is one budget for every session on the account, and only the founder can see how much is left.',
        changed:
            'The manager runs as many agents at once as there is independent work, and a stop is reported to the founder and resumed after the reset.',
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-009': {
        noticed:
            "Every run inherited the manager's model, Opus, even a seven-minute fix. The runs did most of the work, so they used most of the budget.",
        changed:
            'The manager picks the model for each run by how demanding the step is, such as Opus for complex work and Sonnet for routine work, and says why.',
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-010': {
        noticed:
            'In all three sessions that started runs, some work reached the founder without the manager checking it. Once, the founder found a crash that every check had missed.',
        changed:
            'Before passing work on, the manager reruns the checks itself and tells the founder what it checked, what it is only repeating, and what nobody has tried.',
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-011': {
        noticed:
            'Agents seldom ran the app the way the founder uses it, so the founder was its only real tester. One crash reached the founder that a test of the app itself would have caught.',
        changed:
            "The agent that builds a change drives it through the app; the founder tries only what needs the founder's own device or account, listed in the plan.",
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
    'P-012': {
        noticed:
            'New files in code several agents share belonged to no one, and agents lost points for touching them. The list of who owns what had not changed since its first day.',
        changed:
            'A new file belongs to the agent that created it, which adds it to its own line in the list.',
        result: 'In ARC v0.2. Not measured yet: its checks run on the next reviewed sessions.',
    },
};
