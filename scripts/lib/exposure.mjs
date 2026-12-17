// Exposure (D-022): in how many of the sessions looked at was a rule followed? Counted from
// saved transcripts, with no model use. A rule file (arc/exposure/<proposal>.json) says how to
// recognise that. Five kinds (roadmap, E5):
//   call-field        every launched call of a tool carries a named field
//   task-line         every launched call's task (its prompt) holds a line matching a pattern
//   read-before-edit  a file matching a path was read before the session's first edit
//   file-written      a file matching a path was written
//   command-run       a command matching a pattern was run
// "Followed" means what the kind observes and no more: a file read is not a rule obeyed.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validate } from './validate.mjs';

const EDIT_TOOLS = ['Edit', 'Write', 'MultiEdit', 'NotebookEdit'];
const READ_COMMAND = /(^|[\s;&|(])(cat|head|tail|less|sed|awk|grep|rg|wc)\s/;

const KINDS = {
    'call-field': { needs: ['tool', 'field'], unit: 'call', observedAs: (r) => `the ${r.tool} call carries "${r.field}"` },
    'task-line': { needs: ['tool', 'pattern'], unit: 'call', observedAs: (r) => `the ${r.tool} call's task has a line matching ${r.pattern}` },
    'read-before-edit': { needs: ['path'], unit: 'session', observedAs: () => 'a matching file read before the first edit' },
    'file-written': { needs: ['path'], unit: 'session', observedAs: () => 'an edit, a write, or a shell command writing to a matching file' },
    'command-run': { needs: ['pattern'], unit: 'session', observedAs: () => 'a matching command run' },
};
const APPLIES = ['always', 'starts-runs', 'edits'];

export function checkRules(file) {
    const problems = [];
    if (!/^(P-\d{3}|layer\d)$/.test(file.proposal ?? '')) problems.push('proposal: expected P-<nnn> or layer<n>');
    if (!Array.isArray(file.rules) || !file.rules.length) return [...problems, 'rules: expected a list with at least one rule'];
    for (const [i, rule] of file.rules.entries()) {
        const at = rule.id ?? `rules[${i}]`;
        if (typeof rule.id !== 'string') problems.push(`${at}: no id`);
        if (typeof rule.says !== 'string') problems.push(`${at}: no "says" line`);
        if (rule.applies !== undefined && !APPLIES.includes(rule.applies)) problems.push(`${at}: applies is not one of ${APPLIES.join(', ')}`);
        const kind = KINDS[rule.kind];
        if (!kind) {
            problems.push(`${at}: unknown kind ${rule.kind}`);
            continue;
        }
        for (const key of kind.needs) if (typeof rule[key] !== 'string') problems.push(`${at}: ${rule.kind} needs "${key}"`);
        for (const key of ['path', 'pattern', 'exceptAgents']) {
            if (typeof rule[key] !== 'string') continue;
            try {
                new RegExp(rule[key]);
            } catch {
                problems.push(`${at}: "${key}" is not a regular expression`);
            }
        }
    }
    return problems;
}

// A rule file against the schema beside it and the rules of each kind.
export function checkRuleFile(path, schemaPath) {
    const file = JSON.parse(readFileSync(path, 'utf8'));
    const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
    return [...validate(file, schema), ...checkRules(file)];
}

export function loadRules(path) {
    const file = JSON.parse(readFileSync(path, 'utf8'));
    const problems = checkRules(file);
    if (problems.length) throw new Error(`${path}: ${problems.join('; ')}`);
    return file;
}

// Every tool call the session itself made, in order (an agent's own calls are in its own
// file), with whether it was launched: a call the founder rejected or that failed did nothing.
export function ownCalls(entries) {
    const failed = new Set();
    for (const e of entries) {
        if (e.type !== 'user' || !Array.isArray(e.message?.content)) continue;
        for (const c of e.message.content) if (c.type === 'tool_result' && c.is_error) failed.add(c.tool_use_id);
    }
    const calls = [];
    for (const e of entries) {
        if (e.type !== 'assistant' || e.isSidechain) continue;
        for (const c of e.message?.content ?? []) {
            if (c.type === 'tool_use') calls.push({ tool: c.name, input: c.input ?? {}, launched: !failed.has(c.id) });
        }
    }
    return calls;
}

export const callsOf = (entries, tool) => ownCalls(entries).filter((c) => c.tool === tool);

const pathOf = (call) => call.input.file_path ?? call.input.notebook_path ?? '';
const isEdit = (call) => EDIT_TOOLS.includes(call.tool) && call.launched;
// A read: the Read tool, or a shell command that prints files and names a matching one.
function reads(call, path) {
    if (!call.launched) return false;
    if (call.tool === 'Read') return path.test(pathOf(call));
    if (call.tool !== 'Bash') return false;
    const command = call.input.command ?? '';
    return READ_COMMAND.test(command) && command.split(/[\s;&|()<>"']+/).some((word) => path.test(word));
}

// A write: an edit tool, or a shell command that names a matching file and writes somewhere
// (a redirect, tee, sed -i, or a script that opens a file). The second is a guess, on purpose
// a wide one: sessions often write a log entry from the shell.
const SHELL_WRITE = /(>>?\s*["'$\w./~-])|\btee\b|\bsed -i\b|open\(|writeFileSync|\.write\(/;
function writes(call, path) {
    if (!call.launched) return false;
    if (EDIT_TOOLS.includes(call.tool)) return path.test(pathOf(call));
    if (call.tool !== 'Bash') return false;
    const command = call.input.command ?? '';
    return SHELL_WRITE.test(command) && command.split(/[\s;&|()<>"'=]+/).some((word) => path.test(word));
}

// One rule over one session: the units it has (calls, or the session itself) and how many
// followed. `applies: false` when the rule had nothing to act on there.
export function checkSession(entries, rule) {
    const calls = ownCalls(entries);
    if (KINDS[rule.kind].unit === 'call') {
        // Helpers the harness offers (a page fetcher) are not runs; a rule can leave them out.
        const except = rule.exceptAgents ? new RegExp(rule.exceptAgents) : null;
        const mine = calls.filter((c) => c.tool === rule.tool && c.launched && !(except && except.test(c.input.subagent_type ?? '')));
        const lines = rule.pattern ? new RegExp(rule.pattern, 'im') : null;
        const ok = rule.kind === 'call-field' ? (c) => typeof c.input[rule.field] === 'string' && c.input[rule.field].trim() !== '' : (c) => lines.test(c.input.prompt ?? '');
        return { applies: mine.length > 0, units: mine.length, followed: mine.filter(ok).length };
    }
    const applies =
        rule.applies === 'starts-runs' ? calls.some((c) => c.tool === 'Agent' && c.launched) : rule.applies === 'edits' ? calls.some(isEdit) : true;
    if (!applies) return { applies, units: 0, followed: 0 };
    let followed;
    if (rule.kind === 'read-before-edit') {
        const path = new RegExp(rule.path);
        const firstEdit = calls.findIndex(isEdit);
        followed = (firstEdit < 0 ? calls : calls.slice(0, firstEdit)).some((c) => reads(c, path));
    } else if (rule.kind === 'file-written') {
        const path = new RegExp(rule.path);
        followed = calls.some((c) => writes(c, path));
    } else {
        const pattern = new RegExp(rule.pattern);
        followed = calls.some((c) => c.tool === 'Bash' && c.launched && pattern.test(c.input.command ?? ''));
    }
    return { applies, units: 1, followed: followed ? 1 : 0 };
}

// One rule over several sessions. `sessions` is a list of { id, entries }; entries null when
// the transcript is gone. `perSession` keeps each session's own count.
export function exposureOf(rule, sessions) {
    const out = { rule: rule.id, units: 0, followed: 0, sessions: 0, sessionsAll: 0, didNotApply: [], missing: [], missed: [], perSession: [] };
    for (const { id, entries } of sessions) {
        if (!entries) {
            out.missing.push(id);
            continue;
        }
        const r = checkSession(entries, rule);
        if (!r.applies) {
            out.didNotApply.push(id);
            continue;
        }
        out.sessions++;
        out.units += r.units;
        out.followed += r.followed;
        out.perSession.push({ id, units: r.units, followed: r.followed });
        if (r.followed === r.units) out.sessionsAll++;
        else out.missed.push(id);
    }
    return out;
}

// The line a proposal's Result carries. Counts and session ids only (D-003).
export function exposureLine(rule, x) {
    const head =
        KINDS[rule.kind].unit === 'call'
            ? `followed in ${x.followed} of ${x.units} ${rule.tool} calls, in ${x.sessionsAll} of ${x.sessions} sessions`
            : `followed in ${x.followed} of ${x.sessions} sessions`;
    const parts = [`${rule.id}: ${head}`, `(observed as: ${KINDS[rule.kind].observedAs(rule)})`];
    if (rule.standIn) parts.push(`a stand-in: ${rule.standIn}`);
    parts.push(`missed in: ${x.missed.length ? x.missed.join(', ') : 'none'}`);
    if (x.didNotApply.length) parts.push(`did not apply: ${x.didNotApply.join(', ')}`);
    if (x.missing.length) parts.push(`transcript gone: ${x.missing.join(', ')}`);
    return parts.join(' · ');
}

// Sessions are named by the first 8 characters of their id, as everywhere in evals/.
export function findByPrefix(prefix, projectsDir) {
    for (const dir of readdirSync(projectsDir)) {
        const folder = join(projectsDir, dir);
        let names;
        try {
            names = readdirSync(folder);
        } catch {
            continue;
        }
        const name = names.find((n) => n.startsWith(prefix) && n.endsWith('.jsonl'));
        if (name && existsSync(join(folder, name))) return join(folder, name);
    }
    return null;
}

// Choosing sessions (E5.3). Every saved session of one project: the ids in its transcripts folder.
export function idsInFolder(folder) {
    return readdirSync(folder)
        .filter((n) => n.endsWith('.jsonl'))
        .map((n) => n.slice(0, 8))
        .sort();
}

// The reviewed ones: the sessions that have a review record. A record of one agent run names
// the run, not a session (its id has no dashes), and is left out.
export function reviewedIds(recordsDir) {
    const ids = readdirSync(recordsDir)
        .filter((n) => n.endsWith('.json'))
        .map((n) => JSON.parse(readFileSync(join(recordsDir, n), 'utf8')).session ?? '')
        .filter((id) => id.includes('-'))
        .map((id) => id.slice(0, 8));
    return [...new Set(ids)].sort();
}

// When a session began: its first dated entry.
export const startOf = (entries) => entries.find((e) => e.timestamp)?.timestamp ?? null;

// Keeps the sessions that began inside the dates given; one with no date is kept out and named.
export function inDates(sessions, { after, before } = {}) {
    if (!after && !before) return { kept: sessions, out: [] };
    const from = after ? Date.parse(after) : -Infinity;
    const to = before ? Date.parse(before) : Infinity;
    if (Number.isNaN(from) || Number.isNaN(to)) throw new Error('--after and --before take a date such as 2026-12-08 or 2026-11-29T17:35:00Z');
    const kept = [];
    const out = [];
    for (const s of sessions) {
        if (!s.entries) {
            kept.push(s);
            continue;
        }
        const t = Date.parse(startOf(s.entries) ?? '');
        (t >= from && t < to ? kept : out).push(s);
    }
    return { kept, out: out.map((s) => s.id) };
}
