import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { checkRules, loadRules, callsOf, checkCallField, exposureOf, exposureLine, findByPrefix } from '../lib/exposure.mjs';

const rule = { id: 'P-009/model-named', says: 'x', kind: 'call-field', tool: 'Agent', field: 'model' };
const call = (id, input, extra = {}) => ({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name: 'Agent', input }] }, ...extra });
const result = (id, isError = false) => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, is_error: isError }] } });
// A hand-made session: two calls with a model, one without, one rejected, one by an agent.
const session = [
    call('a', { subagent_type: 'audio', model: 'opus' }),
    result('a'),
    call('b', { subagent_type: 'frontend', model: 'sonnet' }),
    result('b'),
    call('c', { subagent_type: 'frontend' }),
    result('c'),
    call('d', { subagent_type: 'content' }),
    result('d', true),
    call('e', { subagent_type: 'content' }, { isSidechain: true }),
    { type: 'assistant', message: { content: [{ type: 'tool_use', id: 'f', name: 'Bash', input: { command: 'ls' } }] } },
];

test('the rule file in arc/exposure is valid', () => {
    const file = loadRules(new URL('../../arc/exposure/P-009.json', import.meta.url).pathname);
    assert.equal(file.rules[0].id, 'P-009/model-named');
});

test('a bad rule file names what is wrong', () => {
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'call-field', tool: 'Agent' }] }), ['r: call-field needs "field"']);
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'guess' }] }), ['r: unknown kind guess']);
    assert.equal(checkRules({ proposal: 'nine', rules: [] }).length, 2);
});

test('calls are the session own calls of that tool; a rejected call was not launched', () => {
    const calls = callsOf(session, 'Agent');
    assert.equal(calls.length, 4);
    assert.deepEqual(calls.map((c) => c.launched), [true, true, true, false]);
});

test('call-field counts launched calls and those that carry the field', () => {
    assert.deepEqual(checkCallField(session, rule), { units: 3, followed: 2 });
    assert.deepEqual(checkCallField([call('a', { model: ' ' }), result('a')], rule), { units: 1, followed: 0 });
});

test('over sessions: followed, missed, did not apply, transcript gone', () => {
    const good = [call('a', { model: 'opus' }), result('a')];
    const x = exposureOf(rule, [
        { id: 'aaaaaaaa', entries: good },
        { id: 'bbbbbbbb', entries: session },
        { id: 'cccccccc', entries: [] },
        { id: 'dddddddd', entries: null },
    ]);
    assert.deepEqual(x, { rule: rule.id, units: 4, followed: 3, sessions: 2, sessionsAll: 1, didNotApply: ['cccccccc'], missing: ['dddddddd'], missed: ['bbbbbbbb'] });
    assert.equal(
        exposureLine(rule, x),
        'P-009/model-named: followed in 3 of 4 Agent calls, in 1 of 2 sessions · (observed as: the Agent call carries "model") · missed in: bbbbbbbb · did not apply: cccccccc · transcript gone: dddddddd',
    );
});

test('the command finds a transcript by the start of its id and prints one line', () => {
    const projects = mkdtempSync(join(tmpdir(), 'exposure-'));
    mkdirSync(join(projects, 'some-project'));
    writeFileSync(join(projects, 'some-project', 'aaaaaaaa-1111.jsonl'), session.map((e) => JSON.stringify(e)).join('\n'));
    assert.ok(findByPrefix('aaaaaaaa', projects).endsWith('aaaaaaaa-1111.jsonl'));
    assert.equal(findByPrefix('zzzzzzzz', projects), null);
    const out = execFileSync('node', [new URL('../exposure.mjs', import.meta.url).pathname, '--rules', new URL('../../arc/exposure/P-009.json', import.meta.url).pathname, '--ids', 'aaaaaaaa,zzzzzzzz', '--projects', projects], { encoding: 'utf8' });
    assert.match(out, /followed in 2 of 3 Agent calls, in 0 of 1 sessions .* missed in: aaaaaaaa · transcript gone: zzzzzzzz/);
});
