// The RingoStar showcase page (W7, D-021): its captures, the relay of its middle slide and the
// numbers on its last one.
import type { Project } from '@/lib/evidence';

// Every capture is a file in public/ringostar/, named on the publishing allowlist.
export const CAPTURES = {
    town: { src: '/ringostar/town.png', width: 960, height: 680 },
    trail: { src: '/ringostar/trail.png', width: 960, height: 652 },
    results: { src: '/ringostar/results.png', width: 960, height: 680 },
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
