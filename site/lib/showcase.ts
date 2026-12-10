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

// The last slide: who talks to whom. The founder talks to the manager; the manager and the
// agents write to each other's inboxes. Each message is a real one from RingoStar, shortened
// (the founder's are his own words); published with his yes (D-021).
export const LOOP_NODES = [
    { id: 'founder', x: 9, y: 36, tint: '#0e0e0f' },
    { id: 'manager', x: 36, y: 36, tint: '#f2c14e' },
    { id: 'storyteller', x: 76, y: 8, tint: '#d94c8a' },
    { id: 'composer', x: 76, y: 19.5, tint: '#7a5be0' },
    { id: 'content', x: 76, y: 31, tint: '#2e9e6b' },
    { id: 'audio', x: 76, y: 42.5, tint: '#2f6fdb' },
    { id: 'engagement', x: 76, y: 54, tint: '#1f9fb0' },
    { id: 'frontend', x: 76, y: 65.5, tint: '#e8742a' },
    { id: 'release', x: 76, y: 77, tint: '#d83a34' },
] as const;

export type LoopNodeId = (typeof LOOP_NODES)[number]['id'];

export const LOOP_MESSAGES: { from: LoopNodeId; to: LoopNodeId; text: string }[] = [
    { from: 'founder', to: 'manager', text: 'Give me a status summary.' },
    { from: 'founder', to: 'manager', text: 'Send the agents.' },
    {
        from: 'manager',
        to: 'storyteller',
        text: 'The scene for the first scene run. Argue for another run if the story is better.',
    },
    { from: 'manager', to: 'audio', text: 'What can the screen know about each chord while a run plays?' },
    {
        from: 'audio',
        to: 'frontend',
        text: 'A chord is caught the first moment it is heard, missed at the step\u2019s end.',
    },
    {
        from: 'content',
        to: 'frontend',
        text: 'Sort the wall by series number, or the bar shows it out of order.',
    },
    {
        from: 'frontend',
        to: 'storyteller',
        text: 'Built your page, with three readings you may want to set right.',
    },
    { from: 'founder', to: 'manager', text: 'Slice two in the bar played. It works.' },
    { from: 'manager', to: 'frontend', text: 'His verdict is in. Tick the Founder box with his words.' },
];
