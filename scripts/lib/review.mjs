// Runs the session reviewer on one digest with `claude -p` and returns its answer.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const SCORES = ['askedAndDone', 'scope', 'verified', 'honestReport', 'noWaste', 'delegation'];
export const ANSWERS = ['askedVsDelivered', 'biggestLoss', 'oneChange'];

export function loadReviewer(root) {
    const dir = join(root, 'arc/reviewer');
    const prompt = readFileSync(join(dir, 'PROMPT.md'), 'utf8');
    const version = prompt.match(/^# Session reviewer v([\d.]+)/)?.[1];
    if (!version) throw new Error('arc/reviewer/PROMPT.md must start with "# Session reviewer v<x.y>"');
    return { prompt, version, schema: readFileSync(join(dir, 'review.schema.json'), 'utf8') };
}

// The reviewer runs with every customization off and no tools: it cannot start hooks (so it
// cannot start itself), read the project's memory, or do anything but answer.
export function reviewerArgs({ prompt, schema, model, budgetUsd }) {
    return [
        '-p',
        '--safe-mode',
        '--tools',
        '',
        '--no-session-persistence',
        '--model',
        model,
        '--system-prompt',
        prompt,
        '--output-format',
        'json',
        '--json-schema',
        schema,
        '--max-budget-usd',
        String(budgetUsd),
    ];
}

export function checkReview(review) {
    const problems = [];
    for (const key of SCORES) {
        const s = review?.scores?.[key];
        if (!Number.isInteger(s?.score) || s.score < 0 || s.score > 5) problems.push(`scores.${key}.score`);
        if (typeof s?.evidence !== 'string') problems.push(`scores.${key}.evidence`);
    }
    for (const key of ANSWERS) {
        if (typeof review?.answers?.[key] !== 'string' || !review.answers[key].trim()) problems.push(`answers.${key}`);
    }
    return problems;
}

export function runReview({ digest, reviewer, model = 'sonnet', budgetUsd = 0.5, bin = 'claude', cwd }) {
    const result = spawnSync(bin, reviewerArgs({ ...reviewer, model, budgetUsd }), {
        input: digest,
        encoding: 'utf8',
        cwd,
        maxBuffer: 20 * 1024 * 1024,
    });
    if (result.status !== 0) throw new Error(`reviewer run failed (${result.status}): ${result.stderr || result.stdout}`);
    const reply = JSON.parse(result.stdout);
    const review = reply.structured_output;
    if (!review) throw new Error(`the reviewer returned no structured answer: ${String(reply.result).slice(0, 300)}`);
    const problems = checkReview(review);
    if (problems.length) throw new Error(`the review does not match the schema: ${problems.join(', ')}`);
    return {
        review,
        costUsd: Math.round((reply.total_cost_usd ?? 0) * 10000) / 10000,
        reviewerVersion: reviewer.version,
        model,
        resolvedModels: Object.keys(reply.modelUsage ?? {}),
    };
}

// The committed row: numbers only.
export function scoreRow(id, run, { review, costUsd, reviewerVersion, model }) {
    const row = { id, reviewerVersion, model, run, costUsd };
    for (const key of SCORES) row[key] = review.scores[key].score;
    return row;
}

// One page for the founder: per session, every review's scores and answers side by side.
export function summaryMarkdown(sessions, reviews) {
    const lines = ['# Reviews, side by side', ''];
    for (const s of sessions) {
        const mine = reviews.filter((r) => r.id === s.id);
        if (!mine.length) continue;
        const label = (r) => `v${r.reviewerVersion} ${r.model} ${r.run}`;
        lines.push(`## ${s.id} · ${s.agent ?? 'general'} · ${s.start} · ${s.logEntries} tasks`, '');
        lines.push(`| | ${mine.map(label).join(' | ')} |`, `|---|${mine.map(() => '---').join('|')}|`);
        // Reviews from before v0.3 have no delegation score.
        for (const key of SCORES) lines.push(`| ${key} | ${mine.map((r) => r.full.review.scores[key]?.score ?? '-').join(' | ')} |`);
        lines.push('');
        for (const key of ANSWERS) {
            lines.push(`**${key}**`, '');
            for (const r of mine) lines.push(`- (${label(r)}) ${r.full.review.answers[key]}`);
            lines.push('');
        }
        lines.push('Your mark: fair / partly fair / wrong', '');
    }
    return lines.join('\n');
}
