import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    byAgent,
    groups,
    inWords,
    median,
    repeatability,
    reviewerRows,
    type Review,
    type Session,
} from '../lib/evidence.ts';

const s = (over: Partial<Session>): Session => ({
    id: 'x',
    parent: null,
    agent: null,
    start: '2026-11-01',
    end: '2026-11-01',
    arc: true,
    activeMinutes: 10,
    founderPrompts: 2,
    toolCalls: 20,
    toolErrors: 0,
    compactions: 0,
    costUsd: 1,
    filesChanged: 1,
    commits: 1,
    ...over,
});

test('median of odd and even lists, and of nothing', () => {
    assert.equal(median([3, 1, 2]), 2);
    assert.equal(median([4, 1, 2, 3]), 2.5);
    assert.equal(median([]), null);
});

test('groups split before ARC, with ARC and agent runs, and count costs that exist', () => {
    const [before, after, runs] = groups([
        s({ arc: false, costUsd: 10 }),
        s({ costUsd: 2 }),
        s({ costUsd: 4 }),
        s({ parent: 'm', agent: 'audio', costUsd: null }),
    ]);
    assert.deepEqual([before.n, after.n, runs.n], [1, 2, 1]);
    assert.equal(after.cost, 3);
    assert.equal(runs.cost, null);
    assert.equal(runs.costN, 0);
});

test('agents are counted, general sessions by that name', () => {
    assert.deepEqual(byAgent([s({}), s({ agent: 'audio' }), s({})]), [
        { agent: 'general', n: 2 },
        { agent: 'audio', n: 1 },
    ]);
});

test('reviewer means leave out zeros and say how many scores they rest on', () => {
    const r = (scope: number, delegation?: number): Review => ({
        id: 'x',
        reviewerVersion: '0.3',
        model: 'sonnet',
        run: 1,
        costUsd: 0.1,
        askedAndDone: 4,
        scope,
        verified: 4,
        honestReport: 4,
        noWaste: 3,
        delegation,
    });
    const [row] = reviewerRows([r(2, 0), r(4, 5), r(0)]);
    assert.deepEqual(row.means.scope, { mean: 3, n: 2 });
    assert.deepEqual(row.means.delegation, { mean: 5, n: 1 });
    assert.equal(row.cost, 0.3);
    assert.equal(inWords(6), 'six');
    assert.equal(inWords(31), '31');
});

test('repeatability counts sessions, those reviewed twice, and equal score pairs', () => {
    const r = (id: string, run: number, scope: number, delegation?: number): Review => ({
        id,
        reviewerVersion: '0.3',
        model: 'sonnet',
        run,
        costUsd: 0.05,
        askedAndDone: 4,
        scope,
        verified: 4,
        honestReport: 4,
        noWaste: 4,
        ...(delegation === undefined ? {} : { delegation }),
    });
    const out = repeatability([r('a', 1, 3, 0), r('a', 2, 4, 0), r('b', 1, 5)], '0.3', 'sonnet');
    assert.deepEqual(out, { sessions: 2, twice: 1, same: 5, pairs: 6 });
    assert.deepEqual(repeatability([], '0.3', 'sonnet'), { sessions: 0, twice: 0, same: 0, pairs: 0 });
});
