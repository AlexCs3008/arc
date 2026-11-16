// The order a visitor walks the history in: each version after the proposals that made it.
import type { Proposal, Version } from '@/lib/content';

export type Stop =
    | { kind: 'version'; id: string; date: string; version: Version; previous: Version | null }
    | { kind: 'proposal'; id: string; date: string; proposal: Proposal };

const PRODUCTS = ['arc', 'reviewer'];

const num = (v: string) => v.split('.').map(Number);
const byVersion = (a: Version, b: Version) => {
    const [x, y] = [num(a.version), num(b.version)];
    return x[0] - y[0] || x[1] - y[1];
};

export const stopId = (s: { kind: string; id: string }) => `${s.kind}-${s.id}`.replace(/\./g, '-');

export function walk(versions: Version[], proposals: Proposal[]): Stop[] {
    const groups = PRODUCTS.flatMap((product) => {
        const own = versions.filter((v) => v.product === product).sort(byVersion);
        return own.map((v, i) => ({
            date: v.date ?? '',
            product: PRODUCTS.indexOf(product),
            version: v,
            stops: [
                ...proposals
                    .filter((p) => p.appliedIn?.product === product && p.appliedIn.version === v.version)
                    .sort((a, b) => a.id.localeCompare(b.id))
                    .map((p): Stop => ({ kind: 'proposal', id: p.id, date: p.date, proposal: p })),
                {
                    kind: 'version',
                    id: `${product}-${v.version}`,
                    date: v.date ?? '',
                    version: v,
                    previous: own[i - 1] ?? null,
                } satisfies Stop,
            ],
        }));
    });
    groups.sort(
        (a, b) => a.date.localeCompare(b.date) || a.product - b.product || byVersion(a.version, b.version),
    );
    const open = proposals
        .filter((p) => !p.appliedIn)
        .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))
        .map((p): Stop => ({ kind: 'proposal', id: p.id, date: p.date, proposal: p }));
    return [...groups.flatMap((g) => g.stops), ...open];
}

// The proposal fields every stop shows, by the start of their label.
export const FIELDS = [
    { key: 'observation', label: 'Observation', open: true },
    { key: 'change', label: 'Change', open: false },
    { key: 'expected', label: 'Expected effect', open: true },
    { key: 'measured', label: 'Measured by', open: false },
    { key: 'result', label: 'Result', open: true },
] as const;

export function field(p: Proposal, label: string): { label: string; text: string } | undefined {
    return p.fields.find((f) => f.label === label || f.label.startsWith(`${label} (`));
}
