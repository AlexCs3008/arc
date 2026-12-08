import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { matchesSchema, findTranscript, cutAtReview, findRecord, saveNewRecord, saveComparison, takeModel, markRecord, renderRecord, projectSet, reviewsDirFor } from '../lib/record.mjs';
import { buildDigest } from '../lib/digest.mjs';
import { SCORES } from '../lib/review.mjs';
import { loadRuns, pickRun, runList, plannedMinutes, overBudget } from '../lib/runs.mjs';

const schema = JSON.parse(readFileSync(new URL('../../arc/reviewer/record.schema.json', import.meta.url), 'utf8'));
const record = () => ({
    session: 'abc-123',
    date: '2026-11-15',
    agent: null,
    source: 'command',
    reviewerVersion: '0.2',
    model: 'claude-sonnet-5-5',
    costUsd: 0.07,
    measurements: { tasks: 1, compactions: 0, contextAddedBeforeFirstChange: null, peakContextTokens: 9, founderPromptsPerTask: 2, costUsdPerTask: null, activeMinutesPerTask: 3, toolErrorRate: 0 },
    review: {
        scores: Object.fromEntries(SCORES.filter((k) => k !== 'delegation').map((k) => [k, { score: 4, evidence: '[F1]' }])),
        answers: { askedVsDelivered: 'a', biggestLoss: 'b', oneChange: 'c' },
    },
    founder: null,
});

test('a record matches the schema, and the schema catches what is wrong', () => {
    assert.deepEqual(matchesSchema(record(), schema), []);
    const bad = record();
    bad.review.scores.scope.score = 7;
    bad.source = 'guess';
    bad.extra = 1;
    delete bad.model;
    bad.founder = { rating: 0, fair: 'maybe', note: '', markedAt: 'x' };
    assert.deepEqual(matchesSchema(bad, schema).sort(), [
        'record.extra: not in the schema',
        'record.founder.fair: not one of fair, partly, wrong',
        'record.founder.rating: below 1',
        'record.model: missing',
        'record.review.scores.scope.score: above 5',
        'record.source: not one of command, hook',
    ]);
});

test('a record is saved once, numbered within its day, and found by session', () => {
    const dir = join(mkdtempSync(join(tmpdir(), 'arc-rec-')), 'docs/reviews');
    const first = saveNewRecord(dir, record());
    const second = saveNewRecord(dir, { ...record(), session: 'other', agent: 'audio' });
    assert.match(first, /2026-11-15-01-general\.json$/);
    assert.match(second, /2026-11-15-02-audio\.json$/);
    assert.equal(findRecord(dir, 'abc-123'), first);
    assert.equal(findRecord(dir, 'nobody'), null);
});

test('marking twice keeps one record with the latest marks; bad marks are refused', () => {
    const dir = mkdtempSync(join(tmpdir(), 'arc-rec-'));
    const path = saveNewRecord(dir, record());
    markRecord(path, { rating: 3, fair: 'partly', note: 'first' }, new Date('2026-11-15T10:00:00Z'));
    const marked = markRecord(path, { rating: 4, fair: 'fair', note: 'my own words' }, new Date('2026-11-16T10:00:00Z'));
    assert.deepEqual(marked.founder, { rating: 4, fair: 'fair', note: 'my own words', markedAt: '2026-11-16' });
    assert.equal(readdirSync(dir).length, 1);
    assert.deepEqual(matchesSchema(JSON.parse(readFileSync(path, 'utf8')), schema), []);
    assert.throws(() => markRecord(path, { rating: 6, fair: 'fair' }), /1 to 5/);
    assert.throws(() => markRecord(path, { rating: 2.5, fair: 'fair' }), /1 to 5/);
    assert.throws(() => markRecord(path, { rating: 3, fair: 'ok' }), /fairness/);
    assert.equal(JSON.parse(readFileSync(path, 'utf8')).founder.rating, 4, 'a refused mark changes nothing');
});

const founder = (text) => ({ type: 'user', promptSource: 'typed', message: { content: text } });
const say = (id, text) => ({ type: 'assistant', message: { id, usage: {}, content: [{ type: 'text', text }] } });
const bash = (id, command) => ({ type: 'assistant', message: { id, usage: {}, content: [{ type: 'tool_use', id: `t${id}`, name: 'Bash', input: { command } }] } });

test('the review step is left out of what is reviewed', () => {
    const typed = [founder('Build it'), say('1', 'Built.'), founder('/review'), bash('2', 'node scripts/review-here.mjs abc'), say('3', 'Here is the review')];
    assert.equal(cutAtReview(typed).length, 2);
    const asked = [founder('Build it'), say('1', 'Built.'), founder('now review the session'), bash('2', 'node scripts/review-here.mjs abc')];
    assert.equal(cutAtReview(asked).length, 3, 'cut where the agent started the review');
    const skill = [founder('Go'), { type: 'assistant', message: { id: '9', usage: {}, content: [{ type: 'tool_use', id: 't', name: 'Skill', input: { skill: 'review' } }] } }];
    assert.equal(cutAtReview(skill).length, 1);
    assert.equal(cutAtReview([founder('Go'), say('1', 'Done')]).length, 2, 'nothing to cut');
    const { text } = buildDigest(cutAtReview(typed), { id: 'abc' });
    assert.ok(!text.includes('review-here') && !text.includes('/review'));
});

test('a transcript is found by its session id in any project folder', () => {
    const projects = mkdtempSync(join(tmpdir(), 'arc-proj-'));
    mkdirSync(join(projects, '-some-project'));
    writeFileSync(join(projects, '-some-project', 'abc.jsonl'), '');
    assert.equal(findTranscript('abc', projects), join(projects, '-some-project', 'abc.jsonl'));
    assert.throws(() => findTranscript('zzz', projects), /no saved transcript/);
});

test('the printed review shows scores, answers and the marks', () => {
    const r = record();
    r.review.scores.verified.score = 0;
    assert.match(renderRecord(r), /Scope: 4 of 5\n {2}\[F1\]/);
    assert.match(renderRecord(r), /Verified: cannot tell/);
    assert.match(renderRecord(r), /Founder: not marked yet$/);
    r.founder = { rating: 4, fair: 'partly', note: 'too kind on scope', markedAt: '2026-11-15' };
    assert.match(renderRecord(r), /Founder: 4 of 5, review partly\. too kind on scope$/);
});

test('a run has its own record, apart from the session that started it', () => {
    const dir = mkdtempSync(join(tmpdir(), 'arc-rec-'));
    const parent = saveNewRecord(dir, record());
    assert.deepEqual(readdirSync(dir).length, 1, 'reviewing the session leaves no record for its runs');
    const run = { ...record(), session: 'aaaa1111bbbb', parent: 'abc-123', run: 'aaaa1111', agent: 'audio' };
    assert.deepEqual(matchesSchema(run, schema), []);
    const path = saveNewRecord(dir, run);
    assert.equal(findRecord(dir, 'abc-123'), parent);
    assert.equal(findRecord(dir, 'aaaa1111bbbb'), path);
    assert.match(renderRecord(run), /^Review of run aaaa1111 of session abc-123 · audio/);
});

test('delegation prints as "no agent runs" when it does not apply, and old records still print', () => {
    const r = record();
    r.review.scores.delegation = { score: 0, evidence: 'no agent runs' };
    assert.match(renderRecord(r), /\nDelegation: no agent runs\n/);
    r.review.scores.delegation = { score: 3, evidence: '2 runs: [R2] unchecked' };
    assert.match(renderRecord(r), /Delegation: 3 of 5\n {2}2 runs: \[R2\] unchecked/);
    delete r.review.scores.delegation;
    assert.deepEqual(matchesSchema(r, schema), []);
    assert.ok(!renderRecord(r).includes('Delegation'));
});

test('runs are read from the folder next to the transcript, and one is picked by name or id', () => {
    const dir = mkdtempSync(join(tmpdir(), 'arc-runs-'));
    mkdirSync(join(dir, 'sess', 'subagents'), { recursive: true });
    const lines = (list) => list.map((e) => JSON.stringify(e)).join('\n');
    const task = { type: 'user', isSidechain: true, timestamp: '2026-11-12T10:00:00Z', message: { content: 'Build it' } };
    const typed = { type: 'user', isSidechain: true, message: { content: 'keep the colors' } };
    const back = { type: 'assistant', isSidechain: true, message: { id: 'm', usage: {}, content: [{ type: 'tool_use', id: 't', name: 'SubagentHandback', input: { message: 'Built.' } }] } };
    for (const [id, agent, entries] of [['aaaa1111bbbb', 'audio', [task, typed, back]], ['cccc2222dddd', 'frontend', [task]], ['eeee3333ffff', 'frontend', [task]]]) {
        writeFileSync(join(dir, 'sess', 'subagents', `agent-${id}.jsonl`), lines(entries));
        writeFileSync(join(dir, 'sess', 'subagents', `agent-${id}.meta.json`), JSON.stringify({ agentType: agent, toolUseId: `use-${id}` }));
    }
    const runs = loadRuns(join(dir, 'sess.jsonl'));
    assert.deepEqual(runs.map((r) => [r.id, r.agent, r.toolUseId, r.founderMessages, r.report]), [
        ['aaaa1111', 'audio', 'use-aaaa1111bbbb', 1, 'Built.'],
        ['cccc2222', 'frontend', 'use-cccc2222dddd', 0, null],
        ['eeee3333', 'frontend', 'use-eeee3333ffff', 0, null],
    ]);
    assert.equal(pickRun(runs, 'audio').id, 'aaaa1111');
    assert.equal(pickRun(runs, 'eeee').agent, 'frontend');
    assert.throws(() => pickRun(runs, 'frontend'), /2 runs of frontend.*cccc2222, eeee3333/);
    assert.throws(() => pickRun(runs, 'content'), /no run/);
    assert.deepEqual(loadRuns(join(dir, 'other.jsonl')), []);
});

test('the review of a run leaves its own review step out', () => {
    const inRun = [founder('Build it'), say('1', 'Built.'), founder('/review'), bash('2', 'node scripts/review-run.mjs abc audio')];
    assert.equal(cutAtReview(inRun).length, 2);
    const asked = [founder('Go'), { type: 'assistant', message: { id: '9', usage: {}, content: [{ type: 'tool_use', id: 't', name: 'Skill', input: { skill: 'review-run' } }] } }];
    assert.equal(cutAtReview(asked).length, 1);
});

test("ARC's own records go to docs/reviews; another project's stay in ARC, out of that project", () => {
    const arc = '/home/me/ARC/';
    assert.equal(reviewsDirFor('/home/me/ARC', arc), '/home/me/ARC/docs/reviews');
    assert.equal(reviewsDirFor('/home/me/REA projects/ringo_star', arc), '/home/me/ARC/evals/local/ringostar/records');
    assert.equal(projectSet('/home/me/REA projects/ringo_star/'), 'ringostar');
});

// Reviewer v0.4 (P-016, P-017).
const v04 = () => ({
    ...record(),
    reviewerVersion: '0.4',
    ranOn: { model: 'claude-opus-5-5', claudeCodeVersion: '2.1.339' },
    measurements: { compactions: 0, contextAddedBeforeFirstChange: null, peakContextTokens: 9, founderPrompts: 2, costUsd: null, activeMinutes: 3, toolErrorRate: 0, longCommands: 1, longCommandMinutes: 4, reportCutChars: 0 },
});

test('a v0.4 record says what the session ran on; an old record still matches', () => {
    assert.deepEqual(matchesSchema(v04(), schema), []);
    assert.deepEqual(matchesSchema(record(), schema), []);
    const bad = v04();
    bad.ranOn = { model: 7 };
    bad.measurements.tasksPerHour = 1;
    assert.deepEqual(matchesSchema(bad, schema).sort(), ['record.measurements.tasksPerHour: not in the schema', 'record.ranOn.claudeCodeVersion: missing', 'record.ranOn.model: expected string or null, found integer']);
});

test('--model is taken out of the arguments, wherever it stands', () => {
    assert.deepEqual(takeModel(['abc', 'audio']), { args: ['abc', 'audio'], model: null });
    assert.deepEqual(takeModel(['abc', '--model', 'opus', 'audio']), { args: ['abc', 'audio'], model: 'opus' });
    assert.deepEqual(takeModel(['--model', 'haiku']), { args: [], model: 'haiku' });
    assert.throws(() => takeModel(['abc', '--model']), /needs a name/);
});

test('a second review is saved beside the record and never over it', () => {
    const dir = mkdtempSync(join(tmpdir(), 'arc-cmp-'));
    const records = join(dir, 'records');
    const path = saveNewRecord(records, { ...record(), founder: { rating: 5, fair: 'fair', note: '', markedAt: '2026-12-08' } });
    const before = readFileSync(path, 'utf8');
    const first = saveComparison(join(dir, 'reviews'), 'abc-123'.slice(0, 8), 'opus', v04());
    const second = saveComparison(join(dir, 'reviews'), 'abc-123'.slice(0, 8), 'opus', v04());
    assert.match(first, /reviews\/abc-123-v0\.4-opus-1\.json$/);
    assert.match(second, /reviews\/abc-123-v0\.4-opus-2\.json$/);
    assert.equal(readFileSync(path, 'utf8'), before);
    assert.deepEqual(readdirSync(records).length, 1);
});

test('a session that started runs lists every one, reviewed or not', () => {
    const summary = (over) => ({ model: 'claude-sonnet-5-5', activeMinutes: 12, toolCalls: 40, toolErrors: 2, peakContextTokens: 150000, compactions: 0, ...over });
    const runs = [
        { id: 'aaaa1111', agentId: 'aaaa1111bbbb', agent: 'audio', report: 'Built.', summary: summary({}) },
        { id: 'cccc2222', agentId: 'cccc2222dddd', agent: 'frontend', report: null, summary: summary({ model: 'claude-opus-5-5', compactions: 1 }) },
        { id: 'eeee3333', agentId: 'eeee3333ffff', agent: 'release', report: null, summary: summary({ toolCalls: 0, toolErrors: 0 }) },
    ];
    const parent = [{ type: 'user', origin: { kind: 'peer', from: 'cccc2222dddd' }, message: { content: '' } }];
    const list = runList(runs, parent, (r) => r.agent === 'audio');
    assert.deepEqual(list[0], { id: 'aaaa1111', agent: 'audio', model: 'claude-sonnet-5-5', activeMinutes: 12, planned: null, toolCalls: 40, peakContextTokens: 150000, compactions: 0, toolErrorRate: 0.05, handedBack: true, reviewed: true });
    assert.deepEqual(list.map((r) => [r.handedBack, r.reviewed, r.toolErrorRate]), [[true, true, 0.05], [true, false, 0.05], [false, false, 0]]);
    const r = { ...v04(), runs: list };
    assert.deepEqual(matchesSchema(r, schema), []);
    const printed = renderRecord(r);
    assert.match(printed, /Runs it started:\n {2}aaaa1111 audio · claude-sonnet-5-5 · 12 minutes, peak 150k tokens, 0 summarized · reviewed\n {2}cccc2222 frontend · claude-opus-5-5 · 12 minutes, peak 150k tokens, 1 summarized\n {2}eeee3333 release .* no report\n/);
    assert.ok(!renderRecord(v04()).includes('Runs it started'));
});

test('the planned minutes of a run come from the budget line of its task', () => {
    assert.equal(plannedMinutes('Step S3.\nBudget: 45 minutes\nRead first: docs/team/RUNS.md'), 45);
    assert.equal(plannedMinutes('- **Budget:** 1 minute'), 1);
    assert.equal(plannedMinutes('No budget here; the budget: unknown'), null);
    assert.equal(plannedMinutes(undefined), null);
    const run = { id: 'aaaa1111', agentId: 'aaaa1111bbbb', agent: 'audio', report: 'done', planned: 30, summary: { model: 'claude-sonnet-5-5', activeMinutes: 41, toolCalls: 10, toolErrors: 0, peakContextTokens: 90000, compactions: 0 } };
    const [line] = runList([run], [], () => false);
    assert.equal(line.planned, 30);
    assert.match(renderRecord({ ...record(), runs: [line] }), /aaaa1111 audio · claude-sonnet-5-5 · 41 of 30 planned minutes, peak 90k tokens/);
});

test('a run is past its budget only while it works, has a budget line, and is over the factor', () => {
    const run = (id, planned, activeMinutes, report = null) => ({ id, planned, report, summary: { activeMinutes } });
    const runs = [run('a', 30, 46), run('b', 30, 45), run('c', null, 300), run('d', 30, 90, 'done'), run('e', 60, 100)];
    assert.deepEqual(overBudget(runs).map((r) => r.id), ['a', 'e']);
    assert.deepEqual(overBudget(runs, 2).map((r) => r.id), []);
});
