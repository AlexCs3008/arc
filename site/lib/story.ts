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
};
