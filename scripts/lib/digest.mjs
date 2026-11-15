// Shortens one saved transcript into a text a reviewer can read in one go.
// Lines are labelled [F1] founder, [A1] agent, [T1] tool call, so a review can point at them.
import { resolve, sep } from 'node:path';
import { summarizeTranscript } from './transcript.mjs';

const CHARS_PER_TOKEN = 3.5;
export const estimateTokens = (text) => Math.ceil(text.length / CHARS_PER_TOKEN);

const clip = (text, max) => {
    const flat = text.replace(/\s+/g, ' ').trim();
    return flat.length <= max ? flat : `${flat.slice(0, max)} [...${flat.length - max} more characters]`;
};

const target = (input) =>
    input.file_path ?? input.command ?? input.description ?? input.pattern ?? input.prompt ?? input.url ?? '';

const textOf = (content) =>
    typeof content === 'string'
        ? content
        : content
              .filter((c) => c.type === 'text')
              .map((c) => c.text)
              .join('\n');

// The events of the main conversation, in order.
export function events(entries) {
    const errors = new Map();
    for (const e of entries) {
        if (e.type !== 'user' || !Array.isArray(e.message?.content)) continue;
        for (const c of e.message.content) {
            if (c.type === 'tool_result') errors.set(c.tool_use_id, c.is_error ? clip(textOf(c.content ?? ''), 160) : null);
        }
    }
    const list = [];
    for (const e of entries) {
        if (e.isSidechain) continue;
        if (e.type === 'system' && e.subtype === 'compact_boundary') list.push({ kind: 'compaction' });
        else if (e.type === 'user') {
            const content = e.message?.content ?? '';
            const isResult = Array.isArray(content) && content.some((c) => c.type === 'tool_result');
            const human = !e.isMeta && (e.promptSource === 'typed' || e.origin?.kind === 'human');
            if (!isResult && human) list.push({ kind: 'founder', text: textOf(content) });
        } else if (e.type === 'assistant') {
            for (const c of e.message?.content ?? []) {
                if (c.type === 'text' && c.text.trim()) list.push({ kind: 'agent', text: c.text });
                else if (c.type === 'tool_use') {
                    list.push({ kind: 'tool', name: c.name, target: String(target(c.input ?? {})), error: errors.get(c.id) ?? null });
                }
            }
        }
    }
    return list;
}

function render(list, { agentChars, lastChars, collapse }) {
    const lines = [];
    let f = 0;
    let a = 0;
    let t = 0;
    let run = [];
    const flush = () => {
        if (!run.length) return;
        const counts = {};
        for (const name of run) counts[name] = (counts[name] ?? 0) + 1;
        const names = Object.entries(counts).map(([name, n]) => `${name} x${n}`);
        lines.push(`  [T${t - run.length + 1}-T${t}] ${run.length} tool calls, all ok: ${names.join(', ')}`);
        run = [];
    };
    list.forEach((ev, i) => {
        if (ev.kind === 'tool') {
            t++;
            if (collapse && !ev.error) return run.push(ev.name);
            flush();
            lines.push(`  [T${t}] ${ev.name} ${clip(ev.target, 110)} -> ${ev.error ? `ERROR ${ev.error}` : 'ok'}`);
            return;
        }
        flush();
        if (ev.kind === 'compaction') lines.push('--- the context filled up here and was summarized ---');
        else if (ev.kind === 'founder') lines.push('', `[F${++f}] FOUNDER: ${clip(ev.text, 1500)}`);
        else {
            // The last message before the founder speaks again is the agent's report: keep more of it.
            const next = list.slice(i + 1).find((x) => x.kind !== 'tool' && x.kind !== 'compaction');
            const isReport = !next || next.kind === 'founder';
            lines.push(`[A${++a}] AGENT: ${clip(ev.text, isReport ? lastChars : agentChars)}`);
        }
    });
    flush();
    return lines.join('\n');
}

const per = (value, tasks) => (tasks > 0 ? Math.round((value / tasks) * 10) / 10 : value);

export function measurements(s, tasks) {
    const added = s.contextAtFirstChange === null ? null : s.contextAtFirstChange - s.startContextTokens;
    return {
        tasks,
        compactions: s.compactions,
        contextAddedBeforeFirstChange: added,
        peakContextTokens: s.peakContextTokens,
        founderPromptsPerTask: per(s.founderPrompts, tasks),
        costUsdPerTask: s.costUsd === null ? null : per(s.costUsd, tasks),
        activeMinutesPerTask: per(s.activeMinutes, tasks),
        toolErrorRate: s.toolCalls ? Math.round((s.toolErrors / s.toolCalls) * 1000) / 1000 : 0,
    };
}

// What the agent may change, from the project's roster (docs/team/ROSTER.md): its row, then the
// notes under the table about shared and unowned files.
export function ownsFromRoster(roster, agent) {
    const lines = roster.split('\n');
    const notes = clip(lines.filter((l) => l.trim() && !l.startsWith('|') && !l.startsWith('#')).join(' '), 900);
    if (!agent) return `none: a general session owns no area. Roster notes: ${notes}`;
    const row = lines.find((l) => l.startsWith(`| ${agent} |`));
    const owns = row ? row.split('|')[2].trim() : 'not listed in the roster table';
    return `${owns}. Roster notes: ${notes}`;
}

// tasks: how many log entries the conversation covers (from the data file), or 0 when unknown.
export function buildDigest(entries, { id, tasks = 0, owns = 'not available', budgetTokens = 40000 }) {
    const s = summarizeTranscript(entries);
    const m = measurements(s, tasks);
    const head = [
        `SESSION ${id} · agent: ${s.agent ?? 'none (general session)'}`,
        'MEASUREMENTS (computed, not judged)',
        ...Object.entries(m).map(([k, v]) => `  ${k}: ${v ?? 'not available'}`),
        'OWNS',
        `  ${owns}`,
        '',
        'WHAT HAPPENED, IN ORDER',
    ].join('\n');
    const list = events(entries);
    const steps = [
        { agentChars: 500, lastChars: 3000, collapse: false },
        { agentChars: 500, lastChars: 3000, collapse: true },
        { agentChars: 250, lastChars: 2000, collapse: true },
        { agentChars: 120, lastChars: 1200, collapse: true },
        { agentChars: 60, lastChars: 600, collapse: true },
    ];
    let text = '';
    for (const step of steps) {
        text = `${head}\n${render(list, step)}\n`;
        if (estimateTokens(text) <= budgetTokens) break;
    }
    return { text, measurements: m, tokens: estimateTokens(text) };
}

// Digests hold a project's own words, so they may only be written inside the ignored folder.
export function assertLocal(outPath, repoRoot) {
    const local = resolve(repoRoot, 'evals/local') + sep;
    if (!resolve(outPath).startsWith(local)) {
        throw new Error(`refusing to write outside evals/local: ${outPath}`);
    }
}
