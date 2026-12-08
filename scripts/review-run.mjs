// Reviews one agent run that a session started, only when the founder asks for it (P-005).
// Usage: node scripts/review-run.mjs <session id>                 lists that session's runs
//        node scripts/review-run.mjs <session id> <agent | run id> [--model <name>]   reviews one and saves the record
// With --model on a run that already has a record, the new review is saved beside it (P-016).
// Run from the root folder of the project the session belonged to (ARC or another one).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDigest, assertLocal, ownsFromRoster } from './lib/digest.mjs';
import { loadRuns, pickRun } from './lib/runs.mjs';
import { loadReviewer, runReview } from './lib/review.mjs';
import { findTranscript, cutAtReview, findRecord, saveNewRecord, saveComparison, takeModel, renderRecord, projectSet, reviewsDirFor } from './lib/record.mjs';

const arcRoot = fileURLToPath(new URL('..', import.meta.url));
const project = process.cwd();
const { args, model } = takeModel(process.argv.slice(2));
const [sessionId = process.env.CLAUDE_CODE_SESSION_ID, wanted] = args;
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
if (existing && !model) {
    console.log(renderRecord(JSON.parse(readFileSync(existing, 'utf8'))));
    console.log(`\nAlready reviewed: ${existing}`);
    process.exit(0);
}

const rosterPath = join(project, 'docs/team/ROSTER.md');
const owns = existsSync(rosterPath) ? ownsFromRoster(readFileSync(rosterPath, 'utf8'), run.agent) : 'not available: the project has no roster';
const digest = buildDigest(cutAtReview(run.entries), { id: run.id, tasks: null, owns, run: { agent: run.agent, parent: sessionId.slice(0, 8) } });

const reviewer = loadReviewer(arcRoot);
const localDir = join(arcRoot, 'evals/local', projectSet(project));
// A second review keeps the first one's digest: its own is named by the reviewer's version.
const digestPath = join(localDir, 'digests', `${run.id}${existing ? `-v${reviewer.version}` : ''}.txt`);
assertLocal(digestPath, arcRoot);
mkdirSync(join(digestPath, '..'), { recursive: true });
writeFileSync(digestPath, digest.text);

const outcome = runReview({ digest: digest.text, reviewer, model: model ?? 'sonnet', cwd: tmpdir() });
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
    ranOn: { model: run.summary.model, claudeCodeVersion: run.summary.claudeCodeVersion },
    measurements: digest.measurements,
    review: outcome.review,
    founder: null,
};
console.log(renderRecord(record));
if (existing) console.log(`\nSaved beside the record, which is unchanged: ${saveComparison(join(localDir, 'reviews'), run.id, model, record)}`);
else console.log(`\nSaved: ${saveNewRecord(reviewsDir, record)}`);
