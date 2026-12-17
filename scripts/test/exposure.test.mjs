import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { checkRules, checkRuleFile, callsOf, checkSession, exposureOf, exposureLine, findByPrefix, idsInFolder, reviewedIds, startOf, inDates } from '../lib/exposure.mjs';

const rulesDir = new URL('../../arc/exposure/', import.meta.url).pathname;
const model = { id: 'P-009/model-named', says: 'x', kind: 'call-field', tool: 'Agent', field: 'model' };
let n = 0;
const use = (name, input, extra = {}) => {
    const id = `t${n++}`;
    return [
        { type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] }, ...extra },
        { type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: id, is_error: extra.rejected === true }] } },
    ];
};
// A hand-made session: two runs with a model, one without, one rejected, one started by an agent.
const session = [
    ...use('Agent', { subagent_type: 'audio', model: 'opus', prompt: 'Read docs/team/RUNS.md first.\n- **Budget:** 20 minutes' }),
    ...use('Agent', { subagent_type: 'frontend', model: 'sonnet', prompt: 'Build it.\nBudget: 10 minutes' }),
    ...use('Agent', { subagent_type: 'frontend', prompt: 'No budget here, though the word Budget appears mid-line.' }),
    ...use('Agent', { subagent_type: 'content' }, { rejected: true }),
    ...use('Agent', { subagent_type: 'content' }, { isSidechain: true }),
    ...use('Bash', { command: 'ls' }),
];

test('every rule file in arc/exposure matches the schema and the rules of its kind', () => {
    const files = readdirSync(rulesDir).filter((f) => f.endsWith('.json') && !f.endsWith('.schema.json'));
    assert.ok(files.length >= 5);
    for (const f of files) assert.deepEqual(checkRuleFile(join(rulesDir, f), join(rulesDir, 'exposure.schema.json')), [], f);
});

test('a bad rule file names what is wrong', () => {
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'call-field', tool: 'Agent' }] }), ['r: call-field needs "field"']);
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'guess' }] }), ['r: unknown kind guess']);
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'command-run', pattern: '(' }] }), ['r: "pattern" is not a regular expression']);
    assert.deepEqual(checkRules({ proposal: 'P-009', rules: [{ id: 'r', says: 's', kind: 'command-run', pattern: 'x', applies: 'often' }] }), [
        'r: applies is not one of always, starts-runs, edits',
    ]);
    assert.equal(checkRules({ proposal: 'nine', rules: [] }).length, 2);
});

test('the check mode fails on a field the schema does not know', () => {
    const dir = mkdtempSync(join(tmpdir(), 'rules-'));
    const path = join(dir, 'P-001.json');
    writeFileSync(path, JSON.stringify({ proposal: 'P-001', rules: [{ ...model, colour: 'red' }] }));
    assert.deepEqual(checkRuleFile(path, join(rulesDir, 'exposure.schema.json')), ['rules[0].colour: not in the schema']);
});

test('calls are the session own calls of that tool; a rejected call was not launched', () => {
    const calls = callsOf(session, 'Agent');
    assert.equal(calls.length, 4);
    assert.deepEqual(calls.map((c) => c.launched), [true, true, true, false]);
});

test('call-field counts launched calls and those that carry the field', () => {
    assert.deepEqual(checkSession(session, model), { applies: true, units: 3, followed: 2 });
    assert.deepEqual(checkSession(use('Agent', { model: ' ' }), model), { applies: true, units: 1, followed: 0 });
    assert.deepEqual(checkSession(use('Bash', { command: 'ls' }), model), { applies: false, units: 0, followed: 0 });
    // A helper that is not a run can be left out by the rule.
    const helper = use('Agent', { subagent_type: 'web-fetch' });
    assert.deepEqual(checkSession([...session, ...helper], model), { applies: true, units: 4, followed: 2 });
    assert.deepEqual(checkSession([...session, ...helper], { ...model, exceptAgents: '^web-fetch$' }), { applies: true, units: 3, followed: 2 });
    assert.equal(checkSession(helper, { ...model, exceptAgents: '^web-fetch$' }).applies, false);
});

test('task-line looks for a line of the task, at its start', () => {
    const budget = { id: 'b', says: 'x', kind: 'task-line', tool: 'Agent', pattern: '^[\\s>*-]*\\**Budget\\b' };
    assert.deepEqual(checkSession(session, budget), { applies: true, units: 3, followed: 2 });
    const note = { id: 'n', says: 'x', kind: 'task-line', tool: 'Agent', pattern: 'docs/team/RUNS\\.md' };
    assert.deepEqual(checkSession(session, note), { applies: true, units: 3, followed: 1 });
});

test('read-before-edit: the read must come before the first edit', () => {
    const rule = { id: 's', says: 'x', kind: 'read-before-edit', applies: 'edits', path: '(^|/)docs/STATUS\\.md$' };
    const read = use('Read', { file_path: '/repo/docs/STATUS.md' });
    const edit = use('Edit', { file_path: '/repo/src/a.js' });
    assert.equal(checkSession([...read, ...edit], rule).followed, 1);
    assert.equal(checkSession([...edit, ...read], rule).followed, 0);
    assert.equal(checkSession([...use('Bash', { command: 'cat docs/STATUS.md | head -20' }), ...edit], rule).followed, 1);
    assert.equal(checkSession([...use('Bash', { command: 'git add docs/STATUS.md' }), ...edit], rule).followed, 0);
    assert.equal(checkSession([...use('Read', { file_path: '/repo/docs/STATUS.md.bak' }), ...edit], rule).followed, 0);
    // A session that changed nothing is one where a rule for sessions that edit did not apply.
    assert.equal(checkSession(read, rule).applies, false);
    // An agent the session started reads the file: that is not the session reading it.
    assert.equal(checkSession([...use('Read', { file_path: '/repo/docs/STATUS.md' }, { isSidechain: true }), ...edit], rule).followed, 0);
});

test('file-written: an edit or a write counts, a read does not', () => {
    const rule = { id: 'l', says: 'x', kind: 'file-written', applies: 'edits', path: '(^|/)docs/(team/[^/]+/)?log/[^/]+\\.md$' };
    const code = use('Edit', { file_path: '/repo/src/a.js' });
    assert.equal(checkSession([...code, ...use('Write', { file_path: '/repo/docs/log/2026-12-17-01-x.md' })], rule).followed, 1);
    assert.equal(checkSession([...code, ...use('Edit', { file_path: '/repo/docs/team/audio/log/2026-12-17-01-x.md' })], rule).followed, 1);
    assert.equal(checkSession([...code, ...use('Read', { file_path: '/repo/docs/log/2026-12-17-01-x.md' })], rule).followed, 0);
    assert.equal(checkSession([...code, ...use('Write', { file_path: '/repo/docs/log/x.md' }, { rejected: true })], rule).followed, 0);
    // Written from the shell: a redirect or a script counts, a plain mention does not.
    assert.equal(checkSession([...code, ...use('Bash', { command: "cat >> docs/log/2026-12-17-01-x.md <<'EOF'\ntext\nEOF" })], rule).followed, 1);
    assert.equal(checkSession([...code, ...use('Bash', { command: "python3 - <<'EOF'\np='docs/log/2026-12-17-01-x.md'; open(p,'a').write('x')\nEOF" })], rule).followed, 1);
    assert.equal(checkSession([...code, ...use('Bash', { command: 'git add docs/log/2026-12-17-01-x.md' })], rule).followed, 0);
});

test('command-run: applies only to sessions that start runs when the rule says so', () => {
    const rule = { id: 'c', says: 'x', kind: 'command-run', applies: 'starts-runs', pattern: 'scripts/check\\.sh' };
    assert.deepEqual(checkSession(session, rule), { applies: true, units: 1, followed: 0 });
    assert.equal(checkSession([...session, ...use('Bash', { command: 'scripts/check.sh 2>&1 | tail -3' })], rule).followed, 1);
    assert.equal(checkSession(use('Bash', { command: 'scripts/check.sh' }), rule).applies, false);
});

test('over sessions: followed, missed, did not apply, transcript gone', () => {
    const x = exposureOf(model, [
        { id: 'aaaaaaaa', entries: use('Agent', { model: 'opus' }) },
        { id: 'bbbbbbbb', entries: session },
        { id: 'cccccccc', entries: [] },
        { id: 'dddddddd', entries: null },
    ]);
    assert.deepEqual(
        { ...x, perSession: x.perSession.length },
        { rule: model.id, units: 4, followed: 3, sessions: 2, sessionsAll: 1, didNotApply: ['cccccccc'], missing: ['dddddddd'], missed: ['bbbbbbbb'], perSession: 2 },
    );
    assert.equal(
        exposureLine(model, x),
        'P-009/model-named: followed in 3 of 4 Agent calls, in 1 of 2 sessions · (observed as: the Agent call carries "model") · missed in: bbbbbbbb · did not apply: cccccccc · transcript gone: dddddddd',
    );
});

test('a rule for whole sessions prints sessions, and a stand-in says so', () => {
    const rule = { id: 'c', says: 'x', standIn: 'only that it ran', kind: 'command-run', pattern: 'check' };
    const x = exposureOf(rule, [{ id: 'aaaaaaaa', entries: use('Bash', { command: 'check' }) }, { id: 'bbbbbbbb', entries: use('Bash', { command: 'ls' }) }]);
    assert.equal(exposureLine(rule, x), 'c: followed in 1 of 2 sessions · (observed as: a matching command run) · a stand-in: only that it ran · missed in: bbbbbbbb');
});

test('the command finds a transcript by the start of its id and prints one line', () => {
    const projects = mkdtempSync(join(tmpdir(), 'exposure-'));
    mkdirSync(join(projects, 'some-project'));
    writeFileSync(join(projects, 'some-project', 'aaaaaaaa-1111.jsonl'), session.map((e) => JSON.stringify(e)).join('\n'));
    assert.ok(findByPrefix('aaaaaaaa', projects).endsWith('aaaaaaaa-1111.jsonl'));
    assert.equal(findByPrefix('zzzzzzzz', projects), null);
    const script = new URL('../exposure.mjs', import.meta.url).pathname;
    const out = execFileSync('node', [script, '--rules', join(rulesDir, 'P-009.json'), '--ids', 'aaaaaaaa,zzzzzzzz', '--projects', projects, '--detail'], { encoding: 'utf8' });
    assert.match(out, /^sessions: 2 \(named\)\n.*followed in 2 of 3 Agent calls, in 0 of 1 sessions .* missed in: aaaaaaaa · transcript gone: zzzzzzzz\n {2}aaaaaaaa: 2 of 3/);
    execFileSync('node', [script, '--check']);
});

test('sessions are chosen by folder, by review record and by the date they began', () => {
    const folder = mkdtempSync(join(tmpdir(), 'choose-'));
    const at = (time) => [{ type: 'user', timestamp: time, message: { content: 'go' } }, ...use('Agent', { model: 'opus' })];
    writeFileSync(join(folder, 'aaaaaaaa-1.jsonl'), at('2026-11-20T10:00:00Z').map((e) => JSON.stringify(e)).join('\n'));
    writeFileSync(join(folder, 'bbbbbbbb-2.jsonl'), at('2026-12-09T10:00:00Z').map((e) => JSON.stringify(e)).join('\n'));
    assert.deepEqual(idsInFolder(folder), ['aaaaaaaa', 'bbbbbbbb']);

    const records = mkdtempSync(join(tmpdir(), 'records-'));
    writeFileSync(join(records, 'one.json'), JSON.stringify({ session: 'bbbbbbbb-2222-3333' }));
    writeFileSync(join(records, 'again.json'), JSON.stringify({ session: 'bbbbbbbb-2222-3333' }));
    writeFileSync(join(records, 'a-run.json'), JSON.stringify({ session: 'a1b2c3d4e5f6a7b8c' }));
    assert.deepEqual(reviewedIds(records), ['bbbbbbbb']);

    const sessions = [
        { id: 'aaaaaaaa', entries: at('2026-11-20T10:00:00Z') },
        { id: 'bbbbbbbb', entries: at('2026-12-09T10:00:00Z') },
        { id: 'gone', entries: null },
    ];
    assert.equal(startOf(sessions[0].entries), '2026-11-20T10:00:00Z');
    const { kept, out } = inDates(sessions, { after: '2026-12-08' });
    assert.deepEqual([kept.map((s) => s.id), out], [['bbbbbbbb', 'gone'], ['aaaaaaaa']]);
    assert.deepEqual(inDates(sessions, { before: '2026-12-08' }).out, ['bbbbbbbb']);
    assert.equal(inDates(sessions).kept.length, 3);
    assert.throws(() => inDates(sessions, { after: 'last week' }));

    const script = new URL('../exposure.mjs', import.meta.url).pathname;
    const out2 = execFileSync('node', [script, '--rules', join(rulesDir, 'P-009.json'), '--folder', folder, '--after', '2026-12-08'], { encoding: 'utf8' });
    assert.match(out2, /^sessions: 1 \(every saved session of the folder; began from 2026-12-08; 1 outside the dates\)\nP-009\/model-named: followed in 1 of 1 Agent calls/);
    assert.throws(() => execFileSync('node', [script, '--rules', join(rulesDir, 'P-009.json')], { stdio: 'pipe' }));
});
