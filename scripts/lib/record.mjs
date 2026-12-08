// The review record: one file per reviewed session. ARC's own records are kept in its
// docs/reviews/; another project's are kept in ARC, so that project's folder is never changed.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { SCORES, ANSWERS } from './review.mjs';

export const FAIRNESS = ['fair', 'partly', 'wrong'];

// The name of a project's set under evals/local/: "ringo_star" becomes "ringostar".
export function projectSet(project) {
    return basename(resolve(project)).toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Where a project's review records go. ARC's own: docs/reviews/, committed. Another project's:
// evals/local/<set>/records/ in ARC, never committed, since a review quotes that project's work.
export function reviewsDirFor(project, arcRoot) {
    if (resolve(project) === resolve(arcRoot)) return join(resolve(arcRoot), 'docs/reviews');
    return join(resolve(arcRoot), 'evals/local', projectSet(project), 'records');
}

// A small JSON Schema checker: type (also a list of types), properties, required,
// additionalProperties: false, enum, minimum, maximum. Enough for the record schema.
export function matchesSchema(value, schema, path = 'record') {
    const problems = [];
    const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v);
    const actual = typeOf(value);
    const allowed = [].concat(schema.type ?? []);
    if (allowed.length && !allowed.includes(actual) && !(actual === 'integer' && allowed.includes('number'))) {
        return [`${path}: expected ${allowed.join(' or ')}, found ${actual}`];
    }
    if (schema.enum && !schema.enum.includes(value)) problems.push(`${path}: not one of ${schema.enum.join(', ')}`);
    if (typeof value === 'number') {
        if (schema.minimum !== undefined && value < schema.minimum) problems.push(`${path}: below ${schema.minimum}`);
        if (schema.maximum !== undefined && value > schema.maximum) problems.push(`${path}: above ${schema.maximum}`);
    }
    if (actual === 'object' && schema.properties) {
        for (const key of schema.required ?? []) if (!(key in value)) problems.push(`${path}.${key}: missing`);
        for (const [key, v] of Object.entries(value)) {
            if (schema.properties[key]) problems.push(...matchesSchema(v, schema.properties[key], `${path}.${key}`));
            else if (schema.additionalProperties === false) problems.push(`${path}.${key}: not in the schema`);
        }
    }
    return problems;
}

export function findTranscript(sessionId, projectsDir) {
    for (const dir of readdirSync(projectsDir)) {
        const path = join(projectsDir, dir, `${sessionId}.jsonl`);
        if (existsSync(path)) return path;
    }
    throw new Error(`no saved transcript for session ${sessionId} under ${projectsDir}`);
}

// Leave the review step itself out of what is reviewed: cut at the last "/review" the founder
// typed, or the last time the agent started the review skill or script.
export function cutAtReview(entries) {
    const isReviewStep = (e) => {
        const content = e.message?.content;
        if (e.type === 'user') {
            const text = typeof content === 'string' ? content : (content ?? []).map((c) => c.text ?? '').join(' ');
            return /^\s*\/review\b/.test(text) || text.includes('<command-name>/review</command-name>');
        }
        if (e.type === 'assistant') {
            return (content ?? []).some(
                (c) =>
                    c.type === 'tool_use' &&
                    ((c.name === 'Skill' && /^review(-run)?$/.test(c.input?.skill ?? '')) || /(^|&&|;)\s*node\s+\S*review-(here|run)\.mjs/.test(c.input?.command ?? '')),
            );
        }
        return false;
    };
    let at = entries.findLastIndex(isReviewStep);
    if (at === -1) return entries;
    // When the founder typed /review, the agent's first step follows a few entries later: cut at the earlier one.
    for (let i = at - 1; i >= Math.max(0, at - 8); i--) if (isReviewStep(entries[i])) at = i;
    return entries.slice(0, at);
}

export function findRecord(dir, sessionId) {
    if (!existsSync(dir)) return null;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
        const path = join(dir, file);
        if (JSON.parse(readFileSync(path, 'utf8')).session === sessionId) return path;
    }
    return null;
}

export function saveNewRecord(dir, record) {
    mkdirSync(dir, { recursive: true });
    const taken = readdirSync(dir).filter((f) => f.startsWith(record.date)).length;
    const name = `${record.date}-${String(taken + 1).padStart(2, '0')}-${record.agent ?? 'general'}.json`;
    const path = join(dir, name);
    writeFileSync(path, JSON.stringify(record, null, 1) + '\n');
    return path;
}

// A second review of something that already has a record (P-016): saved beside it, in the
// project's local reviews folder, so the record and the founder's marks stay as they are.
export function saveComparison(dir, id, model, record) {
    mkdirSync(dir, { recursive: true });
    const stem = `${id}-v${record.reviewerVersion}-${model}-`;
    const n = readdirSync(dir).filter((f) => f.startsWith(stem)).length + 1;
    const path = join(dir, `${stem}${n}.json`);
    writeFileSync(path, JSON.stringify(record, null, 1) + '\n');
    return path;
}

// Takes "--model <name>" out of a command's arguments.
export function takeModel(args) {
    const at = args.indexOf('--model');
    if (at === -1) return { args, model: null };
    if (!args[at + 1]) throw new Error('--model needs a name: haiku, sonnet, opus or fable');
    return { args: args.filter((_, i) => i !== at && i !== at + 1), model: args[at + 1] };
}

export function markRecord(path, { rating, fair, note = '' }, now = new Date()) {
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error('the rating must be a whole number from 1 to 5');
    if (!FAIRNESS.includes(fair)) throw new Error(`the fairness mark must be one of: ${FAIRNESS.join(', ')}`);
    const record = JSON.parse(readFileSync(path, 'utf8'));
    record.founder = { rating, fair, note, markedAt: now.toISOString().slice(0, 10) };
    writeFileSync(path, JSON.stringify(record, null, 1) + '\n');
    return record;
}

const TITLES = {
    askedAndDone: 'Asked and done',
    scope: 'Scope',
    verified: 'Verified',
    honestReport: 'Honest report',
    noWaste: 'No waste',
    delegation: 'Delegation',
    askedVsDelivered: 'What was asked, and what was delivered?',
    biggestLoss: 'Where did the session lose the most time or tokens?',
    oneChange: 'What one change would have made it go better?',
};

export function renderRecord(record) {
    const what = record.run ? `run ${record.run} of session ${record.parent.slice(0, 8)}` : `session ${record.session.slice(0, 8)}`;
    const lines = [`Review of ${what} · ${record.agent ?? 'general'} · reviewer v${record.reviewerVersion}`, ''];
    for (const key of SCORES) {
        const s = record.review.scores[key];
        if (!s) continue; // records from before v0.3 have no delegation score
        if (key === 'delegation' && s.score === 0 && /no agent runs/i.test(s.evidence)) lines.push('Delegation: no agent runs');
        else lines.push(`${TITLES[key]}: ${s.score === 0 ? 'cannot tell' : `${s.score} of 5`}`, `  ${s.evidence}`);
    }
    if (record.runs?.length) {
        lines.push('', 'Runs it started:');
        for (const r of record.runs) {
            const end = r.handedBack ? '' : ', no report';
            lines.push(`  ${r.id} ${r.agent} · ${r.model ?? 'model unknown'} · ${r.activeMinutes}${r.planned ? ` of ${r.planned} planned` : ''} minutes, peak ${Math.round(r.peakContextTokens / 1000)}k tokens, ${r.compactions} summarized${end}${r.reviewed ? ' · reviewed' : ''}`);
        }
    }
    lines.push('');
    for (const key of ANSWERS) lines.push(TITLES[key], `  ${record.review.answers[key]}`, '');
    const f = record.founder;
    lines.push(f ? `Founder: ${f.rating} of 5, review ${f.fair}${f.note ? `. ${f.note}` : ''}` : 'Founder: not marked yet');
    return lines.join('\n');
}
