// The RingoStar showcase page (W7, D-021): its captures, the relay of its middle slide and the
// numbers on its last one.
import type { Project } from '@/lib/evidence';

// Every capture is a file in public/ringostar/, named on the publishing allowlist.
export const CAPTURES = {
    town: { src: '/ringostar/town.png', width: 960, height: 680 },
    trail: { src: '/ringostar/trail.png', width: 960, height: 652 },
} as const;

// One screen of the game, and who did what for it, in the order the work passed. Written for
// the site from RingoStar's roadmap and roster; only the agents' names come from there.
export const RELAY = [
    { agent: 'manager', did: 'plans the order with the founder; never writes code', tint: '#f2c14e' },
    { agent: 'storyteller', did: 'wrote the scene on the trail', tint: '#d94c8a' },
    { agent: 'composer', did: 'wrote the song', tint: '#7a5be0' },
    { agent: 'content', did: 'made it a chart the game can play', tint: '#2e9e6b' },
    { agent: 'audio', did: 'hears each chord while you play', tint: '#2f6fdb' },
    { agent: 'engagement', did: 'says how you played', tint: '#1f9fb0' },
    { agent: 'frontend', did: 'drew what you see here', tint: '#e8742a' },
] as const;

export const FOUNDER_DID = 'plays it; only the founder says it is done';

export function showcaseNumbers(project: Project) {
    const withArc = project.sessions.filter((s) => s.arc);
    return {
        conversations: withArc.length,
        commits: withArc.reduce((n, s) => n + s.commits, 0),
        handoffs: project.team?.handoffs ?? 0,
        decisions: project.team?.decisions ?? 0,
        founderChecks: project.team?.founderChecks ?? 0,
    };
}

// The last slide replays one real session: the manager's conversation of 2026-12-07 in
// RingoStar ("play helpers"). The founder asked once; the manager planned, started agents side
// by side in their own copies of the code, checked each report and merged it, one at a time.
// What happened and in what order is from the manager's log; the order of the merges is
// simplified. The founder's three short lines are his own words (D-021).
export const FLOW_SESSION = '2536ec87';

export const AGENT_TINT: Record<string, string> = {
    frontend: '#e8742a',
    audio: '#2f6fdb',
    release: '#d83a34',
    engagement: '#1f9fb0',
};

// Seconds into the replay; x in the drawing's own units (0 to 960); lane 0, 1 or 2.
export const FLOW_LENGTH = 31;

export const FLOW_RUNS = [
    {
        agent: 'frontend',
        does: 'string colours, caught and missed marks',
        lane: 0,
        x0: 300,
        x1: 560,
        t0: 6.5,
        t1: 13.5,
        xm: 600,
        tm: 14,
    },
    {
        agent: 'audio',
        does: 'hears each note live',
        lane: 1,
        x0: 300,
        x1: 520,
        t0: 6.5,
        t1: 12.5,
        xm: 570,
        tm: 13,
    },
    {
        agent: 'audio',
        does: 'designs the tempo dip',
        lane: 2,
        x0: 300,
        x1: 390,
        t0: 6.5,
        t1: 9,
        xm: 420,
        tm: 9.2,
    },
    {
        agent: 'release',
        does: 'a new field in the saved run',
        lane: 2,
        x0: 470,
        x1: 590,
        t0: 11.5,
        t1: 14.3,
        xm: 630,
        tm: 14.8,
    },
    {
        agent: 'engagement',
        does: 'which runs count',
        lane: 0,
        x0: 660,
        x1: 730,
        t0: 15.5,
        t1: 18.2,
        xm: 755,
        tm: 18.7,
    },
    {
        agent: 'audio',
        does: 'builds the tempo dip',
        lane: 1,
        x0: 660,
        x1: 750,
        t0: 15.5,
        t1: 18.9,
        xm: 780,
        tm: 19.4,
    },
    {
        agent: 'frontend',
        does: 'fixes the test',
        lane: 2,
        x0: 838,
        x1: 866,
        t0: 21.2,
        t1: 23.5,
        xm: 888,
        tm: 24,
    },
    {
        agent: 'audio',
        does: 'the closing sound',
        lane: 1,
        x0: 838,
        x1: 878,
        t0: 21.2,
        t1: 24.1,
        xm: 904,
        tm: 24.6,
    },
    {
        agent: 'frontend',
        does: 'the switch for the dip',
        lane: 0,
        x0: 838,
        x1: 894,
        t0: 21.2,
        t1: 24.7,
        xm: 920,
        tm: 25.2,
    },
] as const;

// What the founder said, where on the line and when.
export const FLOW_SAYS = [
    { text: 'The ask', x: 170, t: 0.4, quote: false },
    { text: 'Start.', x: 272, t: 6, quote: true },
    { text: 'Proceed.', x: 444, t: 11, quote: true },
    { text: 'Fix the test first.', x: 808, t: 20.4, quote: true },
] as const;

// The check failing on main, and the end.
export const FLOW_FAIL = { x: 796, t: 19.6 };
export const FLOW_END = { x: 940, t: 25.6 };

// One line under the drawing at a time: from, to (seconds), text.
export const FLOW_CAPTIONS = [
    {
        t0: 0.4,
        t1: 3.2,
        text: 'One prompt: help for a new player. A colour per string, a tempo dip, a sign for a missed chord.',
    },
    {
        t0: 3.2,
        t1: 6,
        text: 'The manager plans four steps for two agents. It writes no code, and starts nothing yet.',
    },
    { t0: 6, t1: 9.2, text: 'Three runs start side by side, each in its own copy of the code.' },
    { t0: 9.2, t1: 11.5, text: 'A report comes back. The manager checks it and merges it.' },
    {
        t0: 11.5,
        t1: 15.5,
        text: 'The founder answers one question; the next step starts. Merges go one at a time, the full check after each.',
    },
    { t0: 15.5, t1: 19.6, text: 'The next batch goes out as soon as its ground is on main.' },
    {
        t0: 19.6,
        t1: 25.6,
        text: 'The check fails on main. The founder decides; a fix goes out beside the last two steps.',
    },
] as const;

export function flowNumbers(project: Project) {
    const runs = project.sessions.filter((s) => s.parent === FLOW_SESSION);
    return {
        runs: runs.length,
        agents: new Set(runs.map((s) => s.agent)).size,
        commits: runs.reduce((n, s) => n + s.commits, 0),
        runAgents: runs.map((s) => s.agent ?? '').sort(),
    };
}
