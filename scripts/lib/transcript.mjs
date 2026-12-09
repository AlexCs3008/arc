// Turns the entries of one saved Claude Code transcript (.jsonl) into numbers.
// Nothing from the conversation text leaves this function.

const CHANGE_TOOLS = new Set(['Edit', 'Write', 'NotebookEdit']);
const IDLE_MS = 5 * 60 * 1000;
const LONG_COMMAND_MS = 60 * 1000;
// The calls that start an agent run; a session's wait for its runs is counted apart (P-026).
const RUN_TOOLS = new Set(['Agent', 'Task']);

// Minutes covered by at least one of the [start, end] spans: overlapping spans count once.
export function coveredMinutes(spans) {
    const sorted = [...spans].sort((a, b) => a[0] - b[0]);
    let total = 0;
    let end = -Infinity;
    for (const [from, to] of sorted) {
        if (to <= end) continue;
        total += to - Math.max(from, end);
        end = to;
    }
    return Math.round(total / 60000);
}

const contextOf = (u) =>
    (u.input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0);

// A subagent's own transcript marks every entry as a sidechain; pass { subagent: true } for those.
export function summarizeTranscript(entries, { subagent = false } = {}) {
    let agent = null;
    let cost = null;
    let compactions = 0;
    let founderPrompts = 0;
    let toolErrors = 0;
    const times = [];
    const messages = new Map();
    const models = new Map();
    const started = new Map();
    const tools = [];
    let version = null;
    const longSpans = [];
    const runSpans = [];

    for (const e of entries) {
        if (e.timestamp) times.push(Date.parse(e.timestamp));
        if (e.version) version = e.version;
        if (e.type === 'agent-setting') agent = e.agentSetting ?? agent;
        else if (e.type === 'cost-state') cost = e;
        else if (e.type === 'system' && e.subtype === 'compact_boundary') compactions++;
        else if (e.isSidechain && !subagent) continue;
        else if (e.type === 'user') {
            const content = e.message?.content;
            if (Array.isArray(content) && content.some((c) => c.type === 'tool_result')) {
                toolErrors += content.filter((c) => c.type === 'tool_result' && c.is_error).length;
                // A command sent to the background returns at once, so its wait is not seen here.
                for (const c of content) {
                    const call = started.get(c.tool_use_id);
                    const end = Date.parse(e.timestamp);
                    if (call && end - call.at > LONG_COMMAND_MS) (call.run ? runSpans : longSpans).push([call.at, end]);
                }
            } else if (!e.isMeta && (e.promptSource === 'typed' || e.origin?.kind === 'human')) {
                founderPrompts++;
            }
        } else if (e.type === 'assistant') {
            const m = e.message ?? {};
            if (m.usage) messages.set(m.id, m.usage);
            if (m.model && m.model !== '<synthetic>') models.set(m.id, m.model);
            for (const c of m.content ?? []) {
                if (c.type !== 'tool_use') continue;
                tools.push({ name: c.name, input: c.input ?? {}, usage: m.usage });
                started.set(c.id, { at: Date.parse(e.timestamp), run: RUN_TOOLS.has(c.name) });
            }
        }
    }

    times.sort((a, b) => a - b);
    let activeMs = 0;
    for (let i = 1; i < times.length; i++) {
        const gap = times[i] - times[i - 1];
        if (gap < IDLE_MS) activeMs += gap;
    }

    const firstChange = tools.findIndex((t) => CHANGE_TOOLS.has(t.name));
    const before = firstChange === -1 ? [] : tools.slice(0, firstChange);
    const paths = (list, names) =>
        new Set(list.filter((t) => names.has(t.name) && t.input.file_path).map((t) => t.input.file_path));
    const READ = new Set(['Read']);
    const usages = [...messages.values()];
    const modelCounts = new Map();
    for (const name of models.values()) modelCounts.set(name, (modelCounts.get(name) ?? 0) + 1);
    const model = [...modelCounts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

    return {
        agent,
        model,
        claudeCodeVersion: version,
        longCommands: longSpans.length,
        longCommandMinutes: coveredMinutes(longSpans),
        runWaits: runSpans.length,
        runWaitMinutes: coveredMinutes(runSpans),
        spanMinutes: times.length ? Math.round((times[times.length - 1] - times[0]) / 60000) : 0,
        startMs: times[0] ?? null,
        endMs: times[times.length - 1] ?? null,
        activeMinutes: Math.round(activeMs / 60000),
        founderPrompts,
        modelMessages: messages.size,
        toolCalls: tools.length,
        toolErrors,
        compactions,
        startContextTokens: usages.length ? contextOf(usages[0]) : 0,
        peakContextTokens: usages.reduce((max, u) => Math.max(max, contextOf(u)), 0),
        outputTokens: usages.reduce((sum, u) => sum + (u.output_tokens ?? 0), 0),
        costUsd: cost ? Math.round(cost.totalCostUSD * 100) / 100 : null,
        linesAdded: cost?.totalLinesAdded ?? null,
        linesRemoved: cost?.totalLinesRemoved ?? null,
        toolCallsBeforeFirstChange: firstChange === -1 ? null : firstChange,
        filesReadBeforeFirstChange: firstChange === -1 ? null : paths(before, READ).size,
        contextAtFirstChange: firstChange === -1 ? null : contextOf(tools[firstChange].usage ?? {}),
        filesRead: paths(tools, READ).size,
        filesChanged: paths(tools, CHANGE_TOOLS).size,
    };
}

export const isFounderPrompt = (e) =>
    e.type === 'user' &&
    !e.isMeta &&
    !e.isSidechain &&
    (e.promptSource === 'typed' || e.origin?.kind === 'human') &&
    !(Array.isArray(e.message?.content) && e.message.content.some((c) => c.type === 'tool_result'));

// A transcript is a tree: when the founder resubmits or rewinds a prompt, the abandoned attempt
// stays in the file as a sibling of the new one. Where several founder prompts share a parent,
// keep the last and drop the earlier ones with everything that followed from them. Nothing else
// is pruned: parallel tool calls also branch, and those are real work.
export function activeBranch(entries) {
    const children = new Map();
    for (const e of entries) {
        if (!e.uuid || !e.parentUuid) continue;
        if (!children.has(e.parentUuid)) children.set(e.parentUuid, []);
        children.get(e.parentUuid).push(e);
    }
    const dropped = new Set();
    const drop = (e) => {
        dropped.add(e);
        for (const child of children.get(e.uuid) ?? []) drop(child);
    };
    for (const siblings of children.values()) {
        const prompts = siblings.filter(isFounderPrompt);
        for (const abandoned of prompts.slice(0, -1)) drop(abandoned);
    }
    return entries.filter((e) => !dropped.has(e));
}

export function loadTranscript(text) {
    return activeBranch(parseJsonl(text));
}

export function parseJsonl(text) {
    return text
        .split('\n')
        .filter((line) => line.trim())
        .map((line) => JSON.parse(line));
}

// One ARC log entry (markdown) into numbers.
export function summarizeLogEntry(text) {
    const rounds = [...text.matchAll(/feedback round (\d+)/gi)].map((m) => Number(m[1]));
    const notVerified = text.match(/\*\*Not verified:\*\*(.*)/);
    return {
        feedbackRounds: rounds.length ? Math.max(...rounds) : 0,
        notVerifiedOpen: notVerified ? !/^\s*nothing/i.test(notVerified[1]) : false,
        words: text.split(/\s+/).filter(Boolean).length,
    };
}
