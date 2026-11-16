import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseJsonl, activeBranch, summarizeTranscript, summarizeLogEntry } from '../lib/transcript.mjs';
import { validate } from '../lib/validate.mjs';

const usage = (read, out) => ({ input_tokens: 10, cache_read_input_tokens: read, cache_creation_input_tokens: 0, output_tokens: out });
const assistant = (id, ts, u, blocks) => ({ type: 'assistant', timestamp: ts, message: { id, usage: u, content: blocks } });
const tool = (name, file_path) => ({ type: 'tool_use', name, input: { file_path } });

const transcript = [
    { type: 'agent-setting', agentSetting: 'audio' },
    { type: 'user', timestamp: '2026-10-22T10:00:00Z', promptSource: 'typed', message: { content: 'secret words' } },
    assistant('m1', '2026-10-22T10:01:00Z', usage(1000, 5), [tool('Read', '/a')]),
    assistant('m1', '2026-10-22T10:01:01Z', usage(1000, 5), [tool('Read', '/b')]),
    { type: 'user', timestamp: '2026-10-22T10:01:30Z', message: { content: [{ type: 'tool_result', is_error: true }] } },
    assistant('m2', '2026-10-22T10:02:00Z', usage(3000, 7), [tool('Edit', '/a')]),
    { type: 'system', subtype: 'compact_boundary', timestamp: '2026-10-22T12:00:00Z' },
    { type: 'assistant', isSidechain: true, timestamp: '2026-10-22T12:01:00Z', message: { id: 's1', usage: usage(9e6, 9), content: [] } },
    { type: 'cost-state', totalCostUSD: 1.234, totalLinesAdded: 4, totalLinesRemoved: 1 },
];

test('a transcript becomes numbers', () => {
    const s = summarizeTranscript(transcript);
    assert.equal(s.agent, 'audio');
    assert.equal(s.founderPrompts, 1);
    assert.equal(s.modelMessages, 2, 'lines of one message count once; subagent messages are left out');
    assert.equal(s.toolCalls, 3);
    assert.equal(s.toolErrors, 1);
    assert.equal(s.compactions, 1);
    assert.equal(s.startContextTokens, 1010);
    assert.equal(s.peakContextTokens, 3010);
    assert.equal(s.outputTokens, 12);
    assert.equal(s.costUsd, 1.23);
    assert.equal(s.toolCallsBeforeFirstChange, 2);
    assert.equal(s.filesReadBeforeFirstChange, 2);
    assert.equal(s.contextAtFirstChange, 3010);
    assert.equal(s.filesChanged, 1);
    assert.equal(s.activeMinutes, 3, 'the two-hour gap is idle time; the minute after it counts');
});

test('no conversation text reaches the output', () => {
    assert.ok(!JSON.stringify(summarizeTranscript(transcript)).includes('secret'));
});

test('a session that changes nothing has no first change', () => {
    const s = summarizeTranscript(transcript.filter((e) => e.message?.id !== 'm2'));
    assert.equal(s.toolCallsBeforeFirstChange, null);
    assert.equal(s.costUsd, 1.23);
});

test('a subagent transcript is read when asked', () => {
    const side = transcript.map((e) => ({ ...e, isSidechain: true }));
    assert.equal(summarizeTranscript(side).modelMessages, 0);
    assert.equal(summarizeTranscript(side, { subagent: true }).modelMessages, 3);
});

test('jsonl parsing skips blank lines', () => {
    assert.equal(parseJsonl('{"a":1}\n\n{"a":2}\n').length, 2);
});

test('a log entry becomes numbers', () => {
    const open = summarizeLogEntry('- **Done:** x\nFeedback round 1 ... feedback round 3\n- **Not verified:** the real guitar\n');
    assert.deepEqual({ r: open.feedbackRounds, o: open.notVerifiedOpen }, { r: 3, o: true });
    const closed = summarizeLogEntry('- **Not verified:** nothing left\n');
    assert.deepEqual({ r: closed.feedbackRounds, o: closed.notVerifiedOpen }, { r: 0, o: false });
});

test('the validator catches wrong, missing and unknown fields', () => {
    const schema = { tables: { rows: { n: { type: 'number' }, a: { type: 'string|null' } } } };
    assert.deepEqual(validate({ rows: [{ n: 1, a: null }] }, schema), []);
    assert.equal(validate({ rows: [{ n: 'x', a: 'b' }] }, schema).length, 1);
    assert.equal(validate({ rows: [{ a: 'b' }] }, schema).length, 1);
    assert.equal(validate({ rows: [{ n: 1, a: 'b', extra: 1 }] }, schema).length, 1);
    assert.equal(validate({}, schema).length, 1);
});

test('abandoned attempts are left out; parallel tool calls are kept', () => {
    const prompt = (uuid, parentUuid, text) => ({ uuid, parentUuid, type: 'user', promptSource: 'typed', message: { content: text } });
    const reply = (uuid, parentUuid, id) => ({ uuid, parentUuid, type: 'assistant', message: { id, content: [] } });
    const entries = [
        { type: 'agent-setting', agentSetting: 'audio' },
        { uuid: 'root', parentUuid: null, type: 'system' },
        prompt('a', 'root', 'first try'),
        reply('a2', 'a', 'x'),
        prompt('b', 'root', 'second try'),
        reply('b2', 'b', 'y'),
        reply('b3', 'b2', 'y'),
        { uuid: 'r1', parentUuid: 'b2', type: 'user', message: { content: [{ type: 'tool_result' }] } },
        { uuid: 'r2', parentUuid: 'b3', type: 'user', message: { content: [{ type: 'tool_result' }] } },
        prompt('c', 'r2', 'next'),
        { type: 'cost-state', totalCostUSD: 1 },
    ];
    const kept = activeBranch(entries);
    assert.deepEqual(kept.map((x) => x.uuid ?? x.type), ['agent-setting', 'root', 'b', 'b2', 'b3', 'r1', 'r2', 'c', 'cost-state']);
    assert.equal(summarizeTranscript(kept).founderPrompts, 2);
});

test('a field marked optional may be missing, but not of the wrong type', () => {
    const schema = { tables: { rows: { n: { type: 'number' }, extra: { type: 'number', optional: true } } } };
    assert.deepEqual(validate({ rows: [{ n: 1 }, { n: 2, extra: 3 }] }, schema), []);
    assert.equal(validate({ rows: [{ n: 1, extra: 'x' }] }, schema).length, 1);
});
