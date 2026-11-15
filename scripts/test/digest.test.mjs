import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdtempSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildDigest, assertLocal, measurements, estimateTokens, ownsFromRoster } from '../lib/digest.mjs';
import { summarizeTranscript } from '../lib/transcript.mjs';
import { runReview, scoreRow, checkReview, reviewerArgs, summaryMarkdown, SCORES } from '../lib/review.mjs';

const u = { input_tokens: 10, cache_read_input_tokens: 990, cache_creation_input_tokens: 0, output_tokens: 5 };
const say = (id, text) => ({ type: 'assistant', timestamp: '2026-10-22T10:01:00Z', message: { id, usage: u, content: [{ type: 'text', text }] } });
const call = (id, toolId, name, input) => ({ type: 'assistant', timestamp: '2026-10-22T10:01:00Z', message: { id, usage: u, content: [{ type: 'tool_use', id: toolId, name, input }] } });
const result = (toolId, isError, text) => ({ type: 'user', message: { content: [{ type: 'tool_result', tool_use_id: toolId, is_error: isError, content: text }] } });
const founder = (text) => ({ type: 'user', timestamp: '2026-10-22T10:00:00Z', promptSource: 'typed', message: { content: text } });

const transcript = [
    { type: 'agent-setting', agentSetting: 'audio' },
    founder('Fix the strum finder'),
    say('m1', 'Looking at the code.'),
    call('m2', 't1', 'Read', { file_path: '/app/Strum.swift' }),
    result('t1', false, 'file text'),
    call('m3', 't2', 'Bash', { command: 'scripts/check.sh' }),
    result('t2', true, 'lint failed on line 4'),
    call('m4', 't3', 'Edit', { file_path: '/app/Strum.swift' }),
    result('t3', false, ''),
    { type: 'system', subtype: 'compact_boundary' },
    say('m5', 'Done. Fixed and checked.'),
    { type: 'user', isMeta: true, message: { content: 'system note that is not the founder' } },
    { type: 'assistant', isSidechain: true, message: { id: 's', usage: u, content: [{ type: 'text', text: 'subagent chatter' }] } },
];

test('a digest labels founder, agent and tool lines and shows errors', () => {
    const { text } = buildDigest(transcript, { id: 'abc', tasks: 1 });
    assert.match(text, /SESSION abc · agent: audio/);
    assert.match(text, /\[F1\] FOUNDER: Fix the strum finder/);
    assert.match(text, /\[T1\] Read \/app\/Strum.swift -> ok/);
    assert.match(text, /\[T2\] Bash scripts\/check.sh -> ERROR lint failed on line 4/);
    assert.match(text, /\[A2\] AGENT: Done. Fixed and checked./);
    assert.match(text, /context filled up/);
    assert.ok(!text.includes('system note') && !text.includes('subagent chatter'));
});

test('the measurements in a digest come from the same numbers as the data file', () => {
    const s = summarizeTranscript(transcript);
    const m = buildDigest(transcript, { id: 'abc', tasks: 2 }).measurements;
    assert.deepEqual(m, measurements(s, 2));
    assert.equal(m.toolErrorRate, 0.333);
    assert.equal(m.founderPromptsPerTask, 0.5);
    assert.equal(m.contextAddedBeforeFirstChange, 0);
});

test('a long session is shortened to fit the budget', () => {
    const long = [founder('Go')];
    for (let i = 0; i < 400; i++) {
        long.push(say(`a${i}`, 'x'.repeat(2000)), call(`c${i}`, `t${i}`, 'Bash', { command: 'ls '.repeat(60) }), result(`t${i}`, false, ''));
    }
    const { text, tokens } = buildDigest(long, { id: 'big', budgetTokens: 20000 });
    assert.ok(tokens <= 20000, `got ${tokens}`);
    assert.equal(tokens, estimateTokens(text));
    assert.match(text, /tool calls, all ok: Bash x/);
});

test('digests can only be written inside evals/local', () => {
    assert.doesNotThrow(() => assertLocal('/repo/evals/local/ringostar/digests/a.txt', '/repo'));
    assert.throws(() => assertLocal('/repo/evals/ringostar/a.txt', '/repo'));
    assert.throws(() => assertLocal('/repo/evals/local/../ringostar/a.txt', '/repo'));
    assert.throws(() => assertLocal('/tmp/a.txt', '/repo'));
});

const goodReview = {
    scores: Object.fromEntries(SCORES.map((k, i) => [k, { score: i + 1, evidence: '[F1]' }])),
    answers: { askedVsDelivered: 'a', biggestLoss: 'b', oneChange: 'c' },
};
const stub = (reply) => {
    const path = join(mkdtempSync(join(tmpdir(), 'arc-stub-')), 'claude');
    writeFileSync(path, `#!/bin/sh\ncat >/dev/null\ncat <<'JSON'\n${JSON.stringify(reply)}\nJSON\n`);
    chmodSync(path, 0o755);
    return path;
};
const reviewer = { prompt: 'p', schema: '{}', version: '0.1' };

test('a review is read from the reviewer run and reduced to numbers (stub, no model)', () => {
    const bin = stub({ structured_output: goodReview, total_cost_usd: 0.123456 });
    const outcome = runReview({ digest: 'd', reviewer, bin });
    assert.equal(outcome.costUsd, 0.1235);
    const row = scoreRow('abc', 1, outcome);
    assert.deepEqual(row, { id: 'abc', reviewerVersion: '0.1', model: 'sonnet', run: 1, costUsd: 0.1235, askedAndDone: 1, scope: 2, verified: 3, honestReport: 4, noWaste: 5 });
    assert.ok(!JSON.stringify(row).includes('[F1]'), 'no words in the committed row');
});

test('a reply without an answer, or with a bad one, is an error', () => {
    assert.throws(() => runReview({ digest: 'd', reviewer, bin: stub({ result: 'I cannot' }) }), /no structured answer/);
    const bad = structuredClone(goodReview);
    bad.scores.scope.score = 9;
    delete bad.answers.oneChange;
    assert.deepEqual(checkReview(bad), ['scores.scope.score', 'answers.oneChange']);
    assert.throws(() => runReview({ digest: 'd', reviewer, bin: stub({ structured_output: bad }) }), /does not match/);
});

test('the reviewer runs with customizations off, no tools and a spending cap', () => {
    const args = reviewerArgs({ prompt: 'p', schema: '{}', model: 'sonnet', budgetUsd: 0.5 });
    assert.ok(args.includes('--safe-mode') && args.includes('--no-session-persistence'));
    assert.equal(args[args.indexOf('--tools') + 1], '');
    assert.equal(args[args.indexOf('--max-budget-usd') + 1], '0.5');
});

test('the summary puts every review of a session side by side', () => {
    const full = { review: goodReview };
    const md = summaryMarkdown(
        [{ id: 'abc', agent: 'audio', start: '2026-10-22', logEntries: 2 }, { id: 'zzz', agent: null, start: '2026-10-23', logEntries: 0 }],
        [{ id: 'abc', reviewerVersion: '0.1', model: 'sonnet', run: 1, full }, { id: 'abc', reviewerVersion: '0.2', model: 'haiku', run: 1, full }],
    );
    assert.match(md, /## abc · audio · 2026-10-22 · 2 tasks/);
    assert.match(md, /\| \| v0.1 sonnet 1 \| v0.2 haiku 1 \|/);
    assert.match(md, /\| scope \| 2 \| 2 \|/);
    assert.match(md, /- \(v0.2 haiku 1\) c/);
    assert.ok(!md.includes('zzz'), 'sessions without reviews are left out');
});

test('the digest says what the agent owns, from the roster', () => {
    const roster = '# Roster\n\n| Agent | Owns | Hired | Status |\n|---|---|---|---|\n| audio | the engine, `Eval/` | 2026-10-20 | active |\n| frontend | views | 2026-10-20 | active |\n\nShared by every session: STATUS.\n';
    assert.equal(ownsFromRoster(roster, 'audio'), 'the engine, `Eval/`. Roster notes: Shared by every session: STATUS.');
    assert.match(ownsFromRoster(roster, null), /^none: a general session/);
    assert.match(ownsFromRoster(roster, 'hr'), /^not listed in the roster table\. Roster notes: Shared/);
    const { text } = buildDigest(transcript, { id: 'abc', owns: ownsFromRoster(roster, 'audio') });
    assert.match(text, /OWNS\n  the engine, `Eval\/`\./);
});
