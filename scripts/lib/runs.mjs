// The agent runs a session started. Claude Code saves each next to the session's transcript:
// <session id>/subagents/agent-<agent id>.jsonl, with the agent's name in a .meta.json file.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseJsonl, summarizeTranscript } from './transcript.mjs';

const isResult = (e) => Array.isArray(e.message?.content) && e.message.content.some((c) => c.type === 'tool_result');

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
                report: handbacks.at(-1)?.input?.message ?? null,
            };
        });
}

// One run by its id (any prefix of it) or by the agent's name, when that names exactly one.
export function pickRun(runs, wanted) {
    const byId = runs.filter((r) => r.agentId.startsWith(wanted));
    const found = byId.length ? byId : runs.filter((r) => r.agent === wanted);
    if (found.length === 1) return found[0];
    if (!found.length) throw new Error(`no run "${wanted}" in this session`);
    throw new Error(`${found.length} runs of ${wanted}; name one by its id: ${found.map((r) => r.id).join(', ')}`);
}
