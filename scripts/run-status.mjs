// What each agent run of a session is doing now, read from the runs' transcripts with no model
// use (P-020). The manager runs it when a run is well past its budget.
// Usage: node scripts/run-status.mjs [session id] [--all]
//        node scripts/run-status.mjs [session id] --wait [times]
// Without an id it reads the running session. Runs that reported are one line unless --all.
// With --wait it prints nothing and looks once a minute, until a run that has not reported is
// past <times> its budget (1.5 unless given) or every run has reported; then it prints the
// status and ends. Started as a background command, its end is what tells the manager to look,
// so nobody has to remember to.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadRuns, overBudget } from './lib/runs.mjs';
import { findTranscript } from './lib/record.mjs';
import { parseJsonl } from './lib/transcript.mjs';

const argv = process.argv.slice(2);
const all = argv.includes('--all');
const wait = argv.includes('--wait');
const given = Number(argv[argv.indexOf('--wait') + 1]);
const factor = wait && given > 0 ? given : 1.5;
const args = argv.filter((a, i) => !a.startsWith('--') && !(wait && given > 0 && i === argv.indexOf('--wait') + 1));
const sessionId = args[0] ?? process.env.CLAUDE_CODE_SESSION_ID;
if (!sessionId) throw new Error('no session id: pass the id of the session that started the runs');

const LAST = 4;
const clip = (text) => String(text ?? '').replace(/\s+/g, ' ').slice(0, 90);
const contextOf = (u) => (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);

// The last tool calls of a run, one line each, and the size of its context at its last step.
function lastSteps(entries, count = LAST) {
    const calls = [];
    let context = 0;
    for (const e of entries) {
        if (e.type !== 'assistant') continue;
        if (e.message?.usage) context = contextOf(e.message.usage);
        for (const c of e.message?.content ?? []) {
            if (c.type !== 'tool_use') continue;
            const input = c.input ?? {};
            calls.push(`${c.name} ${clip(input.command ?? input.file_path ?? input.pattern ?? input.description ?? '')}`.trim());
        }
    }
    return { calls: calls.slice(-count), context };
}

const transcript = findTranscript(sessionId, join(homedir(), '.claude/projects'));
// A run has also ended when its result reached the session that started it, with or without
// a handed-back report.
const read = () => {
    const arrived = new Set(parseJsonl(readFileSync(transcript, 'utf8')).filter((e) => e.origin?.kind === 'peer').map((e) => e.origin.from));
    return loadRuns(transcript)
        .map((r) => (r.report === null && arrived.has(r.agentId) ? { ...r, report: '' } : r))
        .sort((a, b) => a.summary.startMs - b.summary.startMs);
};
let runs = read();
const MINUTE = 60 * 1000;
while (wait && runs.some((r) => r.report === null) && !overBudget(runs, factor).length) {
    await new Promise((done) => setTimeout(done, MINUTE));
    runs = read();
}
if (wait) {
    const late = overBudget(runs, factor);
    console.log(late.length ? `Past ${factor} times its budget with no report: ${late.map((r) => `${r.id} ${r.agent}`).join(', ')}` : 'Every run has reported.');
}
if (!runs.length) console.log('This session started no agent runs.');
const now = Date.now();
for (const r of runs) {
    const s = r.summary;
    const budget = r.planned ? ` of ${r.planned} planned minutes` : ' minutes, no budget line';
    const over = r.planned && s.activeMinutes > r.planned ? ` · ${(s.activeMinutes / r.planned).toFixed(1)} times its budget` : '';
    const head = `${r.id} ${r.agent} · ${s.model ?? 'model unknown'} · ${s.activeMinutes}${budget}${over}`;
    if (r.report !== null && !all) {
        console.log(`${head} · reported`);
        continue;
    }
    const { calls, context } = lastSteps(r.entries);
    const quiet = Math.round((now - s.endMs) / 60000);
    console.log(`${head} · ${r.report !== null ? 'reported' : `last step ${quiet} minutes ago`}`);
    console.log(`  context ${Math.round(context / 1000)}k tokens, ${s.compactions} summarized, ${s.toolCalls} tool calls, ${s.toolErrors} refused or failed`);
    for (const c of calls) console.log(`  ${c}`);
}
