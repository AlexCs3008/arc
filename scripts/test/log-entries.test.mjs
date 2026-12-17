import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { problemsOf, isChecked } from '../lib/log-entries.mjs';

const root = new URL('../../', import.meta.url).pathname;
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const firstVersion = (path) => {
    const commit = git('log', '--diff-filter=A', '--format=%h', '--', path).trim().split('\n').pop();
    return git('show', `${commit}:${path}`);
};
// A shallow clone (CI) may not hold the commits; those tests are skipped there.
const hasHistory = git('rev-parse', '--is-shallow-repository').trim() === 'false';

test('real past entries without the line fail, read at the commit that added them', { skip: !hasHistory }, () => {
    for (const name of ['2026-11-28-01-plan-tools-for-role-agents', '2026-12-08-05-propose-arc-v03']) {
        assert.deepEqual(problemsOf(firstVersion(`docs/log/${name}.md`)), ['no "Not verified" line']);
    }
});

test('real past entries in both layouts pass', { skip: !hasHistory }, () => {
    for (const name of ['2026-11-15-01-setup', '2026-12-08-06-publish-arc-v03']) {
        assert.deepEqual(problemsOf(firstVersion(`docs/log/${name}.md`)), []);
    }
});

test('an empty label fails; text on the line or under it passes', () => {
    assert.deepEqual(problemsOf('- **Not verified:**\n- **Next:** x'), ['"Not verified" line is empty']);
    assert.deepEqual(problemsOf('**Not verified:**\n- a browser\n'), []);
    assert.deepEqual(problemsOf('- **Not verified:** nothing, no code changed'), []);
});

test('a mention in prose is not the line', () => {
    assert.deepEqual(problemsOf('The not verified items are listed elsewhere.'), ['no "Not verified" line']);
});

test('only entries dated from the start date on are checked', () => {
    assert.equal(isChecked('2026-12-08-05-propose-arc-v03.md'), false);
    assert.equal(isChecked('2026-12-17-01-four-horsemen.md'), true);
    assert.equal(isChecked('2027-01-02-01-x.md'), true);
    assert.equal(isChecked('2027-01-02-01-x.txt'), false);
});
