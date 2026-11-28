// Reviews one agent run that a session started, only when the founder asks for it (P-005).
// Usage: node scripts/review-run.mjs <session id>                 lists that session's runs
//        node scripts/review-run.mjs <session id> <agent | run id> reviews one and saves the record
// Run from the root folder of the project the session belonged to (ARC or another one).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDigest, assertLocal, ownsFromRoster } from './lib/digest.mjs';
import { loadRuns, pickRun } from './lib/runs.mjs';
import { loadReviewer, runReview } from './lib/review.mjs';
import { findTranscript, cutAtReview, findRecord, saveNewRecord, renderRecord, projectSet, reviewsDirFor } from './lib/record.mjs';

const arcRoot = fileURLToPath(new URL('..', import.meta.url));
const project = process.cwd();
const [sessionId = process.env.CLAUDE_CODE_SESSION_ID, wanted] = process.argv.slice(2);
if (!sessionId) throw new Error('no session id: pass the id of the session that started the runs');

const reviewsDir = reviewsDirFor(project, arcRoot);
const runs = loadRuns(findTranscript(sessionId, join(homedir(), '.claude/projects')));
if (!wanted) {
    if (!runs.length) console.log('This session started no agent runs.');
    for (const r of runs) {
        const state = findRecord(reviewsDir, r.agentId) ? 'reviewed' : 'not reviewed';
        console.log(`${r.id}  ${r.agent}  ${r.summary.activeMinutes} minutes, ${r.summary.toolCalls} tool calls  ${state}`);
    }
    process.exit(0);
}

const run = pickRun(runs, wanted);
const existing = findRecord(reviewsDir, run.agentId);
if (existing) {
    console.log(renderRecord(JSON.parse(readFileSync(existing, 'utf8'))));
    console.log(`\nAlready reviewed: ${existing}`);
    process.exit(0);
}

const rosterPath = join(project, 'docs/team/ROSTER.md');
const owns = existsSync(rosterPath) ? ownsFromRoster(readFileSync(rosterPath, 'utf8'), run.agent) : 'not available: the project has no roster';
const digest = buildDigest(cutAtReview(run.entries), { id: run.id, tasks: 1, owns, run: { agent: run.agent, parent: sessionId.slice(0, 8) } });

const digestPath = join(arcRoot, 'evals/local', projectSet(project), 'digests', `${run.id}.txt`);
assertLocal(digestPath, arcRoot);
mkdirSync(join(digestPath, '..'), { recursive: true });
writeFileSync(digestPath, digest.text);

const outcome = runReview({ digest: digest.text, reviewer: loadReviewer(arcRoot), cwd: tmpdir() });
const record = {
    session: run.agentId,
    parent: sessionId,
    run: run.id,
    date: new Date(run.summary.endMs).toISOString().slice(0, 10),
    agent: run.agent,
    source: 'command',
    reviewerVersion: outcome.reviewerVersion,
    model: outcome.resolvedModels[0] ?? outcome.model,
    costUsd: outcome.costUsd,
    measurements: digest.measurements,
    review: outcome.review,
    founder: null,
};
const path = saveNewRecord(reviewsDir, record);
console.log(renderRecord(record));
console.log(`\nSaved: ${path}`);
