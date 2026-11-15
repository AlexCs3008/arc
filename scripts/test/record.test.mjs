import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { matchesSchema, findTranscript, cutAtReview, findRecord, saveNewRecord, markRecord, renderRecord } from '../lib/record.mjs';
import { buildDigest } from '../lib/digest.mjs';
import { SCORES } from '../lib/review.mjs';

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
        scores: Object.fromEntries(SCORES.map((k) => [k, { score: 4, evidence: '[F1]' }])),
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
