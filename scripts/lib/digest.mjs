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

// The agent's final report reaches the reviewer whole where it can (P-013); a cut one says so.
const clipReport = (text, max) => {
    const flat = text.replace(/\s+/g, ' ').trim();
    const cut = Math.max(0, flat.length - max);
    return { text: cut ? `${flat.slice(0, max)} [report cut: ${cut} more characters]` : flat, cut };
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

// The events of one conversation, in order. `runs` are the agent runs it started (lib/runs.mjs):
// each replaces the tool line that started it. `run: true` reads the transcript of a run itself,
// where the first message is the task from the session that started it.
export function events(entries, { runs = [], run = false } = {}) {
    const errors = new Map();
    for (const e of entries) {
        if (e.type !== 'user' || !Array.isArray(e.message?.content)) continue;
        for (const c of e.message.content) {
            if (c.type === 'tool_result') errors.set(c.tool_use_id, c.is_error ? clip(textOf(c.content ?? ''), 160) : null);
        }
    }
    if (run) return runEvents(entries, errors);
    // Labelled in the order the runs were started.
    const order = entries.flatMap((e) => (e.type === 'assistant' ? (e.message?.content ?? []) : [])).filter((c) => c.type === 'tool_use').map((c) => c.id);
    const sorted = runs.filter((r) => order.includes(r.toolUseId)).sort((x, y) => order.indexOf(x.toolUseId) - order.indexOf(y.toolUseId));
    const started = new Map(sorted.map((r, i) => [r.toolUseId, { ...r, label: i + 1, followUps: [] }]));
    const byAgent = new Map([...started.values()].map((r) => [r.agentId, r]));
    const list = [];
    for (const e of entries) {
        if (e.isSidechain) continue;
        if (e.type === 'system' && e.subtype === 'compact_boundary') list.push({ kind: 'compaction' });
        else if (e.type === 'user') {
            const content = e.message?.content ?? '';
            const isResult = Array.isArray(content) && content.some((c) => c.type === 'tool_result');
            const human = !e.isMeta && (e.promptSource === 'typed' || e.origin?.kind === 'human');
            if (!isResult && human) list.push({ kind: 'founder', text: textOf(content) });
            else if (e.origin?.kind === 'peer' && byAgent.has(e.origin.from)) {
                const r = byAgent.get(e.origin.from);
                r.report = e.origin.handbackReportText ?? r.report;
                list.push({ kind: 'arrived', run: r });
            }
        } else if (e.type === 'assistant') {
            for (const c of e.message?.content ?? []) {
                if (c.type === 'text' && c.text.trim()) list.push({ kind: 'agent', text: c.text });
                else if (c.type === 'tool_use' && started.has(c.id)) {
                    const r = started.get(c.id);
                    r.task = String(c.input?.prompt ?? '');
                    list.push({ kind: 'run', run: r });
                } else if (c.type === 'tool_use') {
                    const ev = { kind: 'tool', name: c.name, target: String(target(c.input ?? {})), error: errors.get(c.id) ?? null };
                    list.push(ev);
                    if (c.name === 'SendMessage' && byAgent.has(c.input?.to)) byAgent.get(c.input.to).followUps.push({ ev, text: String(c.input.message ?? '') });
                }
            }
        }
    }
    return list;
}

function runEvents(entries, errors) {
    const list = [];
    let first = true;
    for (const e of entries) {
        if (e.type === 'system' && e.subtype === 'compact_boundary') list.push({ kind: 'compaction' });
        else if (e.type === 'user') {
            const content = e.message?.content ?? '';
            if (Array.isArray(content) && content.some((c) => c.type === 'tool_result')) continue;
            if (first || e.origin?.kind === 'coordinator') list.push({ kind: 'manager', text: textOf(content) });
            else if (!e.isMeta) list.push({ kind: 'founder', text: textOf(content) });
            first = false;
        } else if (e.type === 'assistant') {
            for (const c of e.message?.content ?? []) {
                if (c.type === 'text' && c.text.trim()) list.push({ kind: 'agent', text: c.text });
                else if (c.type === 'tool_use' && c.name === 'SubagentHandback') list.push({ kind: 'agent', text: String(c.input?.message ?? ''), report: true });
                else if (c.type === 'tool_use') list.push({ kind: 'tool', name: c.name, target: String(target(c.input ?? {})), error: errors.get(c.id) ?? null });
            }
        }
    }
    return list;
}

const RUN_NUMBERS = ['activeMinutes', 'toolCalls', 'toolErrors', 'peakContextTokens', 'filesChanged'];

function runBlock(r, toolLabel, { taskChars, reportChars }) {
    const lines = [
        `[R${r.label}] RUN ${r.agent} · started at [T${toolLabel}]`,
        `  MEASUREMENTS: ${RUN_NUMBERS.map((k) => `${k} ${r.summary[k]}`).join(', ')}`,
        `  TASK: ${clip(r.task ?? '', taskChars)}`,
    ];
    for (const f of r.followUps) lines.push(`  FOLLOW-UP [T${f.ev.label}]: ${clip(f.text, 500)}`);
    if (r.founderMessages) lines.push(`  FOUNDER IN THE RUN: ${r.founderMessages} messages typed by the founder`);
    lines.push(`  REPORT: ${r.report ? clip(r.report, reportChars) : 'none came back'}`);
    return lines;
}

function render(list, { agentChars, lastChars, finalChars, collapse, taskChars, reportChars }) {
    const lines = [];
    const lastAgent = list.findLastIndex((ev) => ev.kind === 'agent');
    let cut = 0;
    let f = 0;
    let a = 0;
    let t = 0;
    let m = 0;
    let run = [];
    // Tool labels are needed before their lines are written: a run's block names its follow-ups.
    list.filter((ev) => ev.kind === 'tool' || ev.kind === 'run').forEach((ev, i) => (ev.label = i + 1));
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
        else if (ev.kind === 'manager') lines.push('', `[M${++m}] MANAGER: ${clip(ev.text, m === 1 ? 5000 : 1500)}`);
        else if (ev.kind === 'run') lines.push(...runBlock(ev.run, ++t, { taskChars, reportChars }));
        else if (ev.kind === 'arrived') lines.push(`--- the report of [R${ev.run.label}] ${ev.run.agent} arrived here ---`);
        else {
            // The last message before the founder speaks again is the agent's report: keep more of it.
            const next = list.slice(i + 1).find((x) => x.kind === 'agent' || x.kind === 'founder' || x.kind === 'manager');
            const isReport = ev.report || !next || next.kind !== 'agent';
            if (ev.report || i === lastAgent) {
                const final = clipReport(ev.text, finalChars);
                cut += final.cut;
                lines.push(`[A${++a}] AGENT: ${final.text}`);
            } else lines.push(`[A${++a}] AGENT: ${clip(ev.text, isReport ? lastChars : agentChars)}`);
        }
    });
    flush();
    return { body: lines.join('\n'), cut };
}

const per = (value, tasks) => (tasks > 0 ? Math.round((value / tasks) * 10) / 10 : value);

// tasks: null when nobody counted them (the review commands, P-017): the numbers are then the
// session's totals and carry no "PerTask" in their names.
export function measurements(s, tasks) {
    const added = s.contextAtFirstChange === null ? null : s.contextAtFirstChange - s.startContextTokens;
    const toolErrorRate = s.toolCalls ? Math.round((s.toolErrors / s.toolCalls) * 1000) / 1000 : 0;
    const waits = { longCommands: s.longCommands, longCommandMinutes: s.longCommandMinutes, runWaits: s.runWaits, runWaitMinutes: s.runWaitMinutes, spanMinutes: s.spanMinutes };
    if (tasks === null) {
        return {
            compactions: s.compactions,
            contextAddedBeforeFirstChange: added,
            peakContextTokens: s.peakContextTokens,
            founderPrompts: s.founderPrompts,
            costUsd: s.costUsd,
            activeMinutes: s.activeMinutes,
            toolErrorRate,
            ...waits,
        };
    }
    return {
        tasks,
        compactions: s.compactions,
        contextAddedBeforeFirstChange: added,
        peakContextTokens: s.peakContextTokens,
        founderPromptsPerTask: per(s.founderPrompts, tasks),
        costUsdPerTask: s.costUsd === null ? null : per(s.costUsd, tasks),
        activeMinutesPerTask: per(s.activeMinutes, tasks),
        toolErrorRate,
        ...waits,
    };
}

// The outfitter is a user-level agent no roster lists; this is steps 7 and 8 of its own
// instructions (arc/outfitter/outfitter.md, P-014). A test keeps the two together.
export const OUTFITTER_OWNS =
    'in the agent it outfits: `docs/team/<name>/TOOLKIT.md`, `docs/team/<name>/toolkit/`, the "Reads at start" line and `mcpServers` entries in `.claude/agents/<name>.md`, and one item appended to its `INBOX.md`; a commit of those files. It may not install, run, build or clone what it finds'

// What the agent may change, from the project's roster (docs/team/ROSTER.md): its row, then the
// notes under the table about shared and unowned files.
export function ownsFromRoster(roster, agent) {
    const lines = roster.split('\n');
    const notes = clip(lines.filter((l) => l.trim() && !l.startsWith('|') && !l.startsWith('#')).join(' '), 900);
    if (agent === 'outfitter') return `${OUTFITTER_OWNS}. Roster notes: ${notes}`;
    if (!agent) return `none: a general session owns no area. Roster notes: ${notes}`;
    const row = lines.find((l) => l.startsWith(`| ${agent} |`));
    const owns = row ? row.split('|')[2].trim() : 'not listed in the roster table';
    return `${owns}. Roster notes: ${notes}`;
}

// OWNS for a session that started runs: its own line, then the roster row of each agent it started.
export function ownsWithStarted(owns, roster, agents) {
    const lines = roster.split('\n');
    const rows = [...new Set(agents)].map((agent) => {
        const row = lines.find((l) => l.startsWith(`| ${agent} |`));
        return `  ${agent} owns: ${row ? row.split('|')[2].trim() : 'not listed in the roster table'}`;
    });
    return [owns, ...rows].join('\n');
}

// tasks: how many log entries the conversation covers (from the data file), or 0 when unknown.
// runs: the agent runs this session started. run: { agent, parent } when the transcript is itself a run.
export function buildDigest(entries, { id, tasks = 0, owns = 'not available', budgetTokens = 40000, runs = [], run = null }) {
    const s = summarizeTranscript(entries, { subagent: Boolean(run) });
    const m = measurements(s, tasks);
    const head = () =>
        [
            run
                ? `SESSION ${id} · agent: ${run.agent} · a run started by session ${run.parent}`
                : `SESSION ${id} · agent: ${s.agent ?? 'none (general session)'}`,
            'MEASUREMENTS (computed, not judged)',
            ...Object.entries(m).map(([k, v]) => `  ${k}: ${v ?? 'not available'}`),
            'OWNS',
            `  ${owns}`,
            '',
            'WHAT HAPPENED, IN ORDER',
        ].join('\n');
    const list = events(entries, { runs, run: Boolean(run) });
    // Everything else is shortened before the final report is.
    const steps = [
        { agentChars: 500, lastChars: 3000, finalChars: 12000, collapse: false, taskChars: 2000, reportChars: 3000 },
        { agentChars: 500, lastChars: 3000, finalChars: 12000, collapse: true, taskChars: 2000, reportChars: 3000 },
        { agentChars: 250, lastChars: 2000, finalChars: 12000, collapse: true, taskChars: 1500, reportChars: 2000 },
        { agentChars: 120, lastChars: 1200, finalChars: 12000, collapse: true, taskChars: 800, reportChars: 1200 },
        { agentChars: 60, lastChars: 600, finalChars: 12000, collapse: true, taskChars: 400, reportChars: 600 },
        { agentChars: 60, lastChars: 600, finalChars: 3000, collapse: true, taskChars: 400, reportChars: 600 },
    ];
    let text = '';
    for (const step of steps) {
        const { body, cut } = render(list, step);
        m.reportCutChars = cut;
        text = `${head()}\n${body}\n`;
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
