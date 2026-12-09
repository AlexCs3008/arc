import { test } from 'node:test';
import assert from 'node:assert/strict';
import { writeFileSync, mkdtempSync, chmodSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildDigest, assertLocal, measurements, estimateTokens, ownsFromRoster, ownsWithStarted, OUTFITTER_OWNS } from '../lib/digest.mjs';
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
    assert.deepEqual(m, { ...measurements(s, 2), reportCutChars: 0 });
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
    scores: Object.fromEntries(SCORES.map((k, i) => [k, { score: Math.min(i + 1, 5), evidence: '[F1]' }])),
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
    assert.deepEqual(row, { id: 'abc', reviewerVersion: '0.1', model: 'sonnet', run: 1, costUsd: 0.1235, askedAndDone: 1, scope: 2, verified: 3, honestReport: 4, noWaste: 5, delegation: 5 });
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

// A manager session that started one run, and the run's own transcript.
const peer = (from, report) => ({ type: 'user', isMeta: true, promptSource: 'system', origin: { kind: 'peer', from, handback: true, handbackReportText: report }, message: { content: 'wrapped report' } });
const managerTranscript = [
    { type: 'agent-setting', agentSetting: 'manager' },
    founder('Ship the tuner'),
    call('m1', 't1', 'Read', { file_path: '/docs/ROADMAP.md' }),
    result('t1', false, ''),
    call('m2', 't2', 'Agent', { subagent_type: 'audio', description: 'Audio builds it', prompt: 'Build the tuner. Stop after the tests pass.' }),
    result('t2', false, 'launched'),
    call('m3', 't3', 'SendMessage', { to: 'aaaa1111bbbb', message: 'Use decision 12, not 11.' }),
    result('t3', false, ''),
    peer('aaaa1111bbbb', 'Built. Tests pass. Not verified: on a device.'),
    say('m4', 'The tuner is built and its tests pass.'),
];
const runTranscript = [
    { type: 'user', isSidechain: true, timestamp: '2026-10-22T10:00:00Z', message: { content: 'Build the tuner. Stop after the tests pass.' } },
    { type: 'user', isSidechain: true, isMeta: true, message: { content: 'a note from the program' } },
    { ...call('r1', 'x1', 'Edit', { file_path: '/app/Tuner.swift' }), isSidechain: true },
    { ...result('x1', true, 'no such file'), isSidechain: true },
    { type: 'user', isSidechain: true, isMeta: true, origin: { kind: 'coordinator' }, message: { content: 'Use decision 12, not 11.' } },
    { type: 'user', isSidechain: true, message: { content: 'Founder here: keep the old colors.' } },
    { ...call('r2', 'x2', 'SubagentHandback', { message: 'Built. Tests pass. Not verified: on a device.' }), isSidechain: true },
];
const aRun = { id: 'aaaa1111', agentId: 'aaaa1111bbbb', agent: 'audio', toolUseId: 't2', founderMessages: 1, summary: summarizeTranscript(runTranscript, { subagent: true }) };

test('a run the session started is a block with its task, follow-up, numbers and report', () => {
    const { text } = buildDigest(managerTranscript, { id: 'mgr', runs: [aRun] });
    assert.match(text, /\[R1\] RUN audio · started at \[T2\]\n {2}MEASUREMENTS: activeMinutes 1, toolCalls 2, toolErrors 1, peakContextTokens 1000, filesChanged 1/);
    assert.match(text, / {2}TASK: Build the tuner\. Stop after the tests pass\./);
    assert.match(text, / {2}FOLLOW-UP \[T3\]: Use decision 12, not 11\./);
    assert.match(text, / {2}FOUNDER IN THE RUN: 1 messages/);
    assert.match(text, / {2}REPORT: Built\. Tests pass\. Not verified: on a device\./);
    assert.match(text, /--- the report of \[R1\] audio arrived here ---\n\[A1\] AGENT: The tuner is built/);
    assert.ok(!text.includes('[T2] Agent'), 'the block replaces the tool line');
    assert.ok(!text.includes('wrapped report'));
});

test('a session that started no run has the same digest as before runs existed', () => {
    assert.equal(buildDigest(transcript, { id: 'abc', tasks: 1, runs: [] }).text, buildDigest(transcript, { id: 'abc', tasks: 1 }).text);
    const unknown = buildDigest(managerTranscript, { id: 'mgr' }).text;
    assert.match(unknown, /\[T2\] Agent Audio builds it -> ok/, 'without the run files the tool line stays');
});

test('the digest of a run labels the manager, the founder and the report', () => {
    const { text, measurements: m } = buildDigest(runTranscript, { id: 'aaaa1111', tasks: 1, run: { agent: 'audio', parent: 'mgr' } });
    assert.match(text, /SESSION aaaa1111 · agent: audio · a run started by session mgr/);
    assert.match(text, /\[M1\] MANAGER: Build the tuner/);
    assert.match(text, /\[T1\] Edit \/app\/Tuner.swift -> ERROR no such file/);
    assert.match(text, /\[M2\] MANAGER: Use decision 12/);
    assert.match(text, /\[F1\] FOUNDER: Founder here: keep the old colors\./);
    assert.match(text, /\[A1\] AGENT: Built\. Tests pass\./);
    assert.ok(!text.includes('a note from the program') && !text.includes('SubagentHandback'));
    assert.equal(m.toolErrorRate, 0.5);
});

test('started agents are added to OWNS', () => {
    const roster = '| Agent | Owns |\n|---|---|\n| audio | the engine |\n| frontend | views |\n';
    assert.equal(ownsWithStarted('nothing', roster, ['audio', 'audio', 'hr']), 'nothing\n  audio owns: the engine\n  hr owns: not listed in the roster table');
});

// Reviewer v0.4 (P-013 to P-017).
const at = (entry, time) => ({ ...entry, timestamp: `2026-10-22T${time}Z` });
const handback = (text) => ({ ...call('r9', 'x9', 'SubagentHandback', { message: text }), isSidechain: true });
const task = { type: 'user', isSidechain: true, timestamp: '2026-10-22T10:00:00Z', message: { content: 'Build it.' } };

test('the final report reaches the reviewer whole; a longer one is cut and says so', () => {
    const whole = buildDigest([task, handback(`Built. ${'y'.repeat(9000)} END`)], { id: 'r', tasks: null, run: { agent: 'audio', parent: 'm' } });
    assert.match(whole.text, /y END\n$/);
    assert.equal(whole.measurements.reportCutChars, 0);
    const cut = buildDigest([task, handback('z'.repeat(13000))], { id: 'r', tasks: null, run: { agent: 'audio', parent: 'm' } });
    assert.match(cut.text, /z \[report cut: 1000 more characters\]\n$/);
    assert.equal(cut.measurements.reportCutChars, 1000);
    assert.match(cut.text, / {2}reportCutChars: 1000/);
});

test('in a session, earlier reports keep their old length and only the last is kept whole', () => {
    const session = [founder('One'), say('a1', 'p'.repeat(5000)), founder('Two'), say('a2', 'q'.repeat(5000))];
    const { text, measurements: m } = buildDigest(session, { id: 's', tasks: null });
    assert.match(text, /p{3000} \[\.\.\.2000 more characters\]/);
    assert.match(text, /q{5000}\n$/);
    assert.equal(m.reportCutChars, 0);
});

test('over budget, everything else is shortened before the final report', () => {
    const long = [founder('Go')];
    for (let i = 0; i < 200; i++) long.push(say(`a${i}`, 'x'.repeat(2000)), call(`c${i}`, `t${i}`, 'Bash', { command: 'ls '.repeat(60) }), result(`t${i}`, false, ''));
    long.push(say('last', 'w'.repeat(11000)));
    const { text, tokens, measurements: m } = buildDigest(long, { id: 'big', budgetTokens: 20000 });
    assert.ok(tokens <= 20000, `got ${tokens}`);
    assert.match(text, /w{11000}\n$/);
    assert.equal(m.reportCutChars, 0);
});

test('commands longer than a minute are counted, with their minutes', () => {
    const entries = [
        founder('Go'),
        at(call('m1', 't1', 'Bash', { command: 'scripts/check.sh' }), '10:01:00'),
        at(result('t1', false, 'ok'), '10:05:00'),
        at(call('m2', 't2', 'Bash', { command: 'ls' }), '10:05:10'),
        at(result('t2', false, ''), '10:05:40'),
    ];
    const s = summarizeTranscript(entries);
    assert.equal(s.longCommands, 1);
    assert.equal(s.longCommandMinutes, 4);
    assert.equal(buildDigest(entries, { id: 'w', tasks: null }).measurements.longCommandMinutes, 4);
});

// Reviewer v0.5 (P-026).
test('overlapping commands count each minute once, and a wait for a run is counted apart', () => {
    const entries = [
        at(founder('Go'), '10:00:00'),
        at(call('m1', 't1', 'Bash', { command: 'scripts/check.sh' }), '10:01:00'),
        at(call('m2', 't2', 'Bash', { command: 'npm test' }), '10:02:00'),
        at(call('m3', 't3', 'Agent', { prompt: 'Build it' }), '10:02:30'),
        at(result('t1', false, 'ok'), '10:05:00'),
        at(result('t2', false, 'ok'), '10:07:00'),
        at(result('t3', false, 'done'), '10:22:30'),
    ];
    const s = summarizeTranscript(entries);
    assert.equal(s.longCommands, 2);
    assert.equal(s.longCommandMinutes, 6, 'ten minutes if each call were summed');
    assert.equal(s.runWaits, 1);
    assert.equal(s.runWaitMinutes, 20);
    assert.equal(s.spanMinutes, 23);
    assert.ok(s.longCommandMinutes <= s.spanMinutes && s.runWaitMinutes <= s.spanMinutes, 'a command and a run may overlap each other, so only each is bounded by the span');
    assert.equal(summarizeTranscript([]).spanMinutes, 0);
});

test('the review commands count no tasks, so their numbers carry no "PerTask"', () => {
    const m = measurements(summarizeTranscript(transcript), null);
    assert.deepEqual(Object.keys(m), ['compactions', 'contextAddedBeforeFirstChange', 'peakContextTokens', 'founderPrompts', 'costUsd', 'activeMinutes', 'toolErrorRate', 'longCommands', 'longCommandMinutes', 'runWaits', 'runWaitMinutes', 'spanMinutes']);
    assert.equal(m.founderPrompts, 1);
    assert.ok('founderPromptsPerTask' in measurements(summarizeTranscript(transcript), 1), 'the batch keeps its names');
});

test('a transcript says which model and Claude Code version it ran on', () => {
    const withModel = (e, model) => ({ ...e, version: '2.1.339', message: { ...e.message, model } });
    const s = summarizeTranscript([withModel(say('m1', 'a'), 'claude-opus-5-5'), withModel(say('m2', 'b'), 'claude-opus-5-5'), withModel(say('m3', 'c'), 'claude-haiku-5-5'), withModel(say('m4', 'd'), '<synthetic>')]);
    assert.equal(s.model, 'claude-opus-5-5');
    assert.equal(s.claudeCodeVersion, '2.1.339');
    assert.equal(summarizeTranscript(transcript).model, null);
});

test('an outfitter session is judged against what its own instructions let it write', () => {
    assert.match(ownsFromRoster('| Agent | Owns |\n|---|---|\n| audio | the engine |\n', 'outfitter'), /^in the agent it outfits: `docs\/team\/<name>\/TOOLKIT\.md`.*It may not install, run, build or clone what it finds\./);
    assert.match(ownsFromRoster('', 'outfitter'), /mcpServers/);
    assert.ok(OUTFITTER_OWNS.includes('INBOX.md'));
});

test('the reviewing model is the one that was asked for', () => {
    const bin = stub({ structured_output: goodReview, total_cost_usd: 0.1 });
    assert.equal(runReview({ digest: 'd', reviewer, bin, model: 'opus' }).model, 'opus');
    assert.equal(runReview({ digest: 'd', reviewer, bin }).model, 'sonnet');
    const args = reviewerArgs({ prompt: 'p', schema: '{}', model: 'opus', budgetUsd: 0.5 });
    assert.equal(args[args.indexOf('--model') + 1], 'opus');
});
