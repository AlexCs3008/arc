import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkReport, parseReport } from '../lib/quotes.mjs';

const root = mkdtempSync(join(tmpdir(), 'quotes-'));
mkdirSync(join(root, 'pack'));
writeFileSync(join(root, 'pack', 'README.md'), ['# Pack', '', 'We delete', 'what loses.', '', 'Skills are small', 'and `composable`.', ...Array(30).fill('filler'), 'A far line.'].join('\n'));
writeFileSync(join(root, '..', 'outside.md'), 'secret words');

const problems = (text) => checkReport(text, root).problems.map((p) => p.problem);

test('a true quote passes, across a line break and with code marks', () => {
    const r = checkReport('- [O] It cuts skills.\n  > pack/README.md:3 | We delete what loses.\n- [O] Small.\n  > pack/README.md:6 | Skills are small and `composable`.\n', root);
    assert.deepEqual(r, { claims: 2, quotes: 2, problems: [] });
});

test('a changed quote fails', () => {
    assert.deepEqual(problems('- [O] x\n  > pack/README.md:3 | We keep what loses.'), ['quote is not in pack/README.md']);
});

test('a missing file fails, and so does a path outside the snapshot', () => {
    assert.deepEqual(problems('- [O] x\n  > pack/NOPE.md:1 | We delete'), ['pack/NOPE.md is not in the snapshot']);
    assert.deepEqual(problems('- [O] x\n  > ../outside.md:1 | secret words'), ['../outside.md is outside the snapshot']);
});

test('a true quote at the wrong line fails and says where it is', () => {
    assert.deepEqual(problems('- [O] x\n  > pack/README.md:3 | A far line.'), ['quote is at pack/README.md:38, not at line 3']);
});

test('an [O] claim needs evidence, and evidence needs the form and a claim', () => {
    assert.deepEqual(problems('- [O] bare claim\n- [D] derived, needs none\n'), ['[O] claim with no evidence line']);
    assert.deepEqual(problems('- [O] x\n  > see the readme'), ['[O] claim with no evidence line', 'evidence line not in the form "> path:line | quote"']);
    assert.deepEqual(problems('Some text.\n\n  > pack/README.md:3 | We delete'), ['evidence line with no [O] claim above it']);
});

test('a quote over 30 words fails', () => {
    const long = Array(31).fill('filler').join(' ');
    assert.deepEqual(problems(`- [O] x\n  > pack/README.md:8 | ${long}`), ['quote has 31 words; the limit is 30']);
});

test('a claim may wrap and carry two quotes', () => {
    const { claims } = parseReport('- [O] a long claim\n  that wraps\n  > a.md:1 | one\n  > b.md:2 | two\n');
    assert.equal(claims[0].quotes.length, 2);
});

test('the command reads the report with and without --root', () => {
    const report = join(root, 'report.md');
    writeFileSync(report, '- [O] x\n  > pack/README.md:3 | We delete what loses.\n');
    const script = new URL('../check-quotes.mjs', import.meta.url).pathname;
    const withRoot = spawnSync('node', [script, report, '--root', root], { encoding: 'utf8' });
    assert.equal(withRoot.status, 0);
    assert.match(withRoot.stdout, /claims 1 · quotes 1 · failed 0/);
    const without = spawnSync('node', [script, report], { encoding: 'utf8' });
    assert.match(without.stdout, /claims 1 · quotes 1 · failed 1/);
});
