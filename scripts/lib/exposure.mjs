// Exposure (D-022): in how many of the sessions looked at was a rule followed? Counted from
// saved transcripts, with no model use. A rule file (arc/exposure/P-<nnn>.json) says how to
// recognise that. One kind so far (roadmap, E5.1):
//   call-field: every call of a tool that was launched carries a named field.
// "Followed" means what the kind observes and no more: a model named is not the right model.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const KINDS = {
    'call-field': { needs: ['tool', 'field'], observedAs: (r) => `the ${r.tool} call carries "${r.field}"` },
};

export function checkRules(file) {
    const problems = [];
    if (!/^P-\d{3}$/.test(file.proposal ?? '') && !/^layer\d$/.test(file.proposal ?? '')) problems.push('proposal: expected P-<nnn> or layer<n>');
    if (!Array.isArray(file.rules) || !file.rules.length) return [...problems, 'rules: expected a list with at least one rule'];
    for (const [i, rule] of file.rules.entries()) {
        const at = rule.id ?? `rules[${i}]`;
        if (typeof rule.id !== 'string') problems.push(`${at}: no id`);
        if (typeof rule.says !== 'string') problems.push(`${at}: no "says" line`);
        const kind = KINDS[rule.kind];
        if (!kind) problems.push(`${at}: unknown kind ${rule.kind}`);
        else for (const key of kind.needs) if (typeof rule[key] !== 'string') problems.push(`${at}: ${rule.kind} needs "${key}"`);
    }
    return problems;
}

export function loadRules(path) {
    const file = JSON.parse(readFileSync(path, 'utf8'));
    const problems = checkRules(file);
    if (problems.length) throw new Error(`${path}: ${problems.join('; ')}`);
    return file;
}

// Every call of one tool the session itself made (an agent's own calls are in its own file),
// with whether it was launched: a call the founder rejected or that failed started nothing.
export function callsOf(entries, tool) {
    const failed = new Set();
    for (const e of entries) {
        if (e.type !== 'user' || !Array.isArray(e.message?.content)) continue;
        for (const c of e.message.content) if (c.type === 'tool_result' && c.is_error) failed.add(c.tool_use_id);
    }
    const calls = [];
    for (const e of entries) {
        if (e.type !== 'assistant' || e.isSidechain) continue;
        for (const c of e.message?.content ?? []) {
            if (c.type === 'tool_use' && c.name === tool) calls.push({ input: c.input ?? {}, launched: !failed.has(c.id) });
        }
    }
    return calls;
}

// One rule over one session: how many launched calls there were and how many followed it.
export function checkCallField(entries, rule) {
    const calls = callsOf(entries, rule.tool).filter((c) => c.launched);
    const followed = calls.filter((c) => typeof c.input[rule.field] === 'string' && c.input[rule.field].trim()).length;
    return { units: calls.length, followed };
}

// One rule over several sessions. `sessions` is a list of { id, entries }; entries null when
// the transcript is gone. A session with no such call is one where the rule did not apply.
export function exposureOf(rule, sessions) {
    const out = { rule: rule.id, units: 0, followed: 0, sessions: 0, sessionsAll: 0, didNotApply: [], missing: [], missed: [] };
    for (const { id, entries } of sessions) {
        if (!entries) {
            out.missing.push(id);
            continue;
        }
        const r = checkCallField(entries, rule);
        if (!r.units) {
            out.didNotApply.push(id);
            continue;
        }
        out.sessions++;
        out.units += r.units;
        out.followed += r.followed;
        if (r.followed === r.units) out.sessionsAll++;
        else out.missed.push(id);
    }
    return out;
}

// The line a proposal's Result carries. Counts and session ids only (D-003).
export function exposureLine(rule, x) {
    const parts = [`${rule.id}: followed in ${x.followed} of ${x.units} ${rule.tool} calls, in ${x.sessionsAll} of ${x.sessions} sessions`];
    parts.push(`(observed as: ${KINDS[rule.kind].observedAs(rule)})`);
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
