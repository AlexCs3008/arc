import { test } from 'node:test';
import assert from 'node:assert/strict';
import { walk, type Stop } from '../lib/history.ts';
import type { Proposal, Version } from '../lib/content.ts';

const v = (product: string, version: string, date: string): Version => ({
    product,
    version,
    date,
    title: null,
    notes: null,
    proposals: [],
    current: false,
    layers: [],
    intro: [],
    text: '',
    diff: null,
});
const p = (id: string, date: string, appliedIn: Proposal['appliedIn']): Proposal => ({
    id,
    date,
    title: id,
    status: appliedIn ? 'applied' : 'proposed',
    statusText: '',
    appliedIn,
    fields: [],
});
const ids = (stops: Stop[]) => stops.map((s) => s.id);

test('versions come after the proposals that made them, in date order across both lanes', () => {
    const stops = walk(
        [
            v('reviewer', '0.2', '2026-11-15'),
            v('arc', '0.1', '2026-10-20'),
            v('reviewer', '0.1', '2026-11-15'),
            v('arc', '0.2', '2026-12-01'),
        ],
        [
            p('P-003', '2026-11-30', { product: 'arc', version: '0.2' }),
            p('P-001', '2026-11-15', { product: 'reviewer', version: '0.2' }),
            p('P-004', '2026-12-02', null),
        ],
    );
    assert.deepEqual(ids(stops), [
        'arc-0.1',
        'reviewer-0.1',
        'P-001',
        'reviewer-0.2',
        'P-003',
        'arc-0.2',
        'P-004',
    ]);
    const second = stops.find((s) => s.id === 'reviewer-0.2');
    assert.equal(second?.kind === 'version' && second.previous?.version, '0.1');
});
