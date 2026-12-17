import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { brush } from '../site-birds/ink.mjs';

const build = new URL('../site-birds/build.mjs', import.meta.url).pathname;

// The birds on the home tour are generated; the file the site imports must be exactly what the
// generator gives, so a hand edit or a stale file is caught.
test('site/components/birds/strokes.ts is what scripts/site-birds/build.mjs gives, byte for byte', () => {
    const run = spawnSync(process.execPath, [build, '--check'], { encoding: 'utf8' });
    assert.equal(run.status, 0, run.stdout + run.stderr);
});

test('the brush gives the same mark every time for the same seed', () => {
    const mark = { seed: 3, pts: [[0, 0], [40, 10], [80, 0]], w: [2, 6, 1] };
    assert.equal(brush(mark).d, brush(mark).d);
    assert.notEqual(brush(mark).d, brush({ ...mark, seed: 4 }).d);
});
