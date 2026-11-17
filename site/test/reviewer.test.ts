import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { rubric } from '../lib/reviewer.ts';
import { SCORES } from '../lib/evidence.ts';

test('the rubric quotes the first sentence after each bold key', () => {
    const text =
        '**scope** - it stopped\nwhere it was told. 1: more.\n**oneChange** - What one change? More.';
    assert.deepEqual(rubric(text), { scope: 'it stopped where it was told.', oneChange: 'What one change?' });
});

test('the current reviewer text describes every score the site shows, and three answers', () => {
    const versions: { product: string; current: boolean; text: string }[] = JSON.parse(
        readFileSync(join(import.meta.dirname, '../content/versions.json'), 'utf8'),
    ).versions;
    const current = versions.find((v) => v.product === 'reviewer' && v.current);
    const r = rubric(current?.text ?? '');
    for (const s of SCORES) assert.ok(r[s.key], `no description for ${s.key}`);
    for (const k of ['askedVsDelivered', 'biggestLoss', 'oneChange']) assert.ok(r[k], `no answer ${k}`);
});
