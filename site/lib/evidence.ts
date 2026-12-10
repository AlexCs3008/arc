// Summaries of content/evidence.json. Every number the evidence page shows is computed here.
export interface Session {
    id: string;
    parent: string | null;
    agent: string | null;
    start: string;
    end: string;
    arc: boolean;
    activeMinutes: number;
    founderPrompts: number;
    toolCalls: number;
    toolErrors: number;
    compactions: number;
    costUsd: number | null;
    filesChanged: number;
    commits: number;
}

export interface Review {
    id: string;
    reviewerVersion: string;
    model: string;
    run: number;
    costUsd: number;
    askedAndDone: number;
    scope: number;
    verified: number;
    honestReport: number;
    noWaste: number;
    delegation?: number;
}

export interface Project {
    project: string;
    sessions: Session[];
    logEntries: number;
    team: {
        handoffs: number;
        handoffsBetweenAgents: number;
        decisions: number;
        founderChecks: number;
    } | null;
    reviews: Review[];
    totals: {
        conversations: number;
        beforeArc: number;
        afterArc: number;
        agentRuns: number;
        reviews: number;
        reviewCostUsd: number;
    };
}

export function median(values: number[]): number | null {
    if (values.length === 0) return null;
    const s = [...values].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

const round = (n: number, places: number) => Math.round(n * 10 ** places) / 10 ** places;

export interface Group {
    key: string;
    label: string;
    n: number;
    minutes: number | null;
    prompts: number | null;
    toolCalls: number | null;
    compactions: number | null;
    cost: number | null;
    costN: number;
}

// Conversations started by the founder before ARC, after ARC, and agent runs started by a manager.
export function groups(sessions: Session[]): Group[] {
    const make = (key: string, label: string, rows: Session[]): Group => {
        const costs = rows.map((r) => r.costUsd).filter((c): c is number => c !== null);
        const m = median(costs);
        return {
            key,
            label,
            n: rows.length,
            minutes: median(rows.map((r) => r.activeMinutes)),
            prompts: median(rows.map((r) => r.founderPrompts)),
            toolCalls: median(rows.map((r) => r.toolCalls)),
            compactions: median(rows.map((r) => r.compactions)),
            cost: m === null ? null : round(m, 2),
            costN: costs.length,
        };
    };
    return [
        make(
            'before',
            'Before ARC',
            sessions.filter((s) => !s.arc && !s.parent),
        ),
        make(
            'after',
            'With ARC',
            sessions.filter((s) => s.arc && !s.parent),
        ),
        make(
            'runs',
            'Agent runs',
            sessions.filter((s) => s.parent),
        ),
    ];
}

export function byAgent(sessions: Session[]): { agent: string; n: number }[] {
    const counts = new Map<string, number>();
    for (const s of sessions) counts.set(s.agent ?? 'general', (counts.get(s.agent ?? 'general') ?? 0) + 1);
    return [...counts]
        .map(([agent, n]) => ({ agent, n }))
        .sort((a, b) => b.n - a.n || a.agent.localeCompare(b.agent));
}

export const SCORES = [
    { key: 'askedAndDone', label: 'Asked and done' },
    { key: 'scope', label: 'Scope' },
    { key: 'verified', label: 'Verified' },
    { key: 'honestReport', label: 'Honest report' },
    { key: 'noWaste', label: 'No waste' },
    { key: 'delegation', label: 'Delegation' },
] as const;

export type ScoreKey = (typeof SCORES)[number]['key'];

export interface ReviewerRow {
    version: string;
    model: string;
    n: number;
    cost: number;
    means: Record<ScoreKey, { mean: number; n: number } | null>;
}

// Mean of each score per reviewer version and model. A 0 means "cannot tell" or "does not apply"
// and is left out of the mean; n says how many scores the mean rests on.
export function reviewerRows(reviews: Review[]): ReviewerRow[] {
    const keys = [...new Set(reviews.map((r) => `${r.reviewerVersion}|${r.model}`))].sort();
    return keys.map((k) => {
        const [version, model] = k.split('|');
        const rows = reviews.filter((r) => r.reviewerVersion === version && r.model === model);
        const means = Object.fromEntries(
            SCORES.map(({ key }) => {
                const values = rows.map((r) => r[key] ?? 0).filter((v) => v > 0);
                return [
                    key,
                    values.length
                        ? {
                              mean: round(values.reduce((a, b) => a + b, 0) / values.length, 1),
                              n: values.length,
                          }
                        : null,
                ];
            }),
        ) as ReviewerRow['means'];
        return {
            version,
            model,
            n: rows.length,
            cost: round(
                rows.reduce((t, r) => t + r.costUsd, 0),
                2,
            ),
            means,
        };
    });
}

const WORDS = [
    'no',
    'one',
    'two',
    'three',
    'four',
    'five',
    'six',
    'seven',
    'eight',
    'nine',
    'ten',
    'eleven',
    'twelve',
];

// A count as a word, for prose ("Six layers"); past twelve, digits.
export function inWords(n: number): string {
    return WORDS[n] ?? String(n);
}

export interface Repeat {
    sessions: number;
    twice: number;
    same: number;
    pairs: number;
}

// For one reviewer version and model: how many sessions were reviewed, how many of them twice,
// and on those, how often the two runs gave the same score (zeros included: "cannot tell" twice
// is the same answer).
export function repeatability(reviews: Review[], version: string, model: string): Repeat {
    const rows = reviews.filter((r) => r.reviewerVersion === version && r.model === model);
    const bySession = new Map<string, Review[]>();
    for (const r of rows) bySession.set(r.id, [...(bySession.get(r.id) ?? []), r]);
    let same = 0;
    let pairs = 0;
    let twice = 0;
    for (const runs of bySession.values()) {
        if (runs.length < 2) continue;
        twice++;
        const [a, b] = runs;
        for (const { key } of SCORES) {
            if (a[key] === undefined || b[key] === undefined) continue;
            pairs++;
            if (a[key] === b[key]) same++;
        }
    }
    return { sessions: bySession.size, twice, same, pairs };
}
