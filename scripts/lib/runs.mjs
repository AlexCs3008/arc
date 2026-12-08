// The agent runs a session started. Claude Code saves each next to the session's transcript:
// <session id>/subagents/agent-<agent id>.jsonl, with the agent's name in a .meta.json file.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseJsonl, summarizeTranscript } from './transcript.mjs';

const isResult = (e) => Array.isArray(e.message?.content) && e.message.content.some((c) => c.type === 'tool_result');

const textOf = (e) => {
    const content = e?.message?.content;
    if (typeof content === 'string') return content;
    return (content ?? []).filter((c) => c.type === 'text').map((c) => c.text).join('\n');
};

// The budget line the manager writes in a run's task (P-020): "Budget: <n> minutes".
export function plannedMinutes(task) {
    const found = /^[\s>*-]*\**Budget:\**\s*(\d+)\s*minutes?\b/im.exec(task ?? '');
    return found ? Number(found[1]) : null;
}

export function loadRuns(transcriptPath) {
    const dir = join(transcriptPath.replace(/\.jsonl$/, ''), 'subagents');
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
        .filter((f) => f.endsWith('.jsonl') && existsSync(join(dir, f.replace('.jsonl', '.meta.json'))))
        .map((f) => {
            const meta = JSON.parse(readFileSync(join(dir, f.replace('.jsonl', '.meta.json')), 'utf8'));
            const entries = parseJsonl(readFileSync(join(dir, f), 'utf8'));
            const typed = entries.filter((e) => e.type === 'user' && !isResult(e) && !e.isMeta);
            const handbacks = entries
                .flatMap((e) => (e.type === 'assistant' ? (e.message?.content ?? []) : []))
                .filter((c) => c.type === 'tool_use' && c.name === 'SubagentHandback');
            return {
                id: f.slice(6, 14),
                agentId: f.slice(6, -6),
                agent: meta.agentType,
                toolUseId: meta.toolUseId,
                path: join(dir, f),
                entries,
                summary: summarizeTranscript(entries, { subagent: true }),
                // The first message is the task; anything typed after it came from the founder.
                founderMessages: Math.max(0, typed.length - 1),
                planned: plannedMinutes(textOf(typed[0])),
                report: handbacks.at(-1)?.input?.message ?? null,
            };
        });
}

// One line of numbers per run, reviewed or not, for the record of the session that started
// them (P-017), with the minutes the manager planned beside the minutes it took (P-020). `arrived` holds the ids of runs whose report reached that session.
export function runList(runs, parentEntries, isReviewed) {
    const arrived = new Set(parentEntries.filter((e) => e.origin?.kind === 'peer').map((e) => e.origin.from));
    return runs.map((r) => ({
        id: r.id,
        agent: r.agent,
        model: r.summary.model,
        activeMinutes: r.summary.activeMinutes,
        planned: r.planned ?? null,
        toolCalls: r.summary.toolCalls,
        peakContextTokens: r.summary.peakContextTokens,
        compactions: r.summary.compactions,
        toolErrorRate: r.summary.toolCalls ? Math.round((r.summary.toolErrors / r.summary.toolCalls) * 1000) / 1000 : 0,
        handedBack: r.report !== null || arrived.has(r.agentId),
        reviewed: isReviewed(r),
    }));
}

// The runs still working that are past `factor` times their budget (P-020). A run with no
// budget line, or one that has reported, is never among them.
export function overBudget(runs, factor = 1.5) {
    return runs.filter((r) => r.report === null && r.planned && r.summary.activeMinutes > r.planned * factor);
}

// One run by its id (any prefix of it) or by the agent's name, when that names exactly one.
export function pickRun(runs, wanted) {
    const byId = runs.filter((r) => r.agentId.startsWith(wanted));
    const found = byId.length ? byId : runs.filter((r) => r.agent === wanted);
    if (found.length === 1) return found[0];
    if (!found.length) throw new Error(`no run "${wanted}" in this session`);
    throw new Error(`${found.length} runs of ${wanted}; name one by its id: ${found.map((r) => r.id).join(', ')}`);
}
