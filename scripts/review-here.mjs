// Reviews the session it is run from and saves the record in this project's docs/reviews/.
// Usage: node scripts/review-here.mjs [session id]   (default: the running session)
// Run from the root folder of the project the session belonged to (ARC or another one).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadTranscript, summarizeTranscript } from './lib/transcript.mjs';
import { buildDigest, assertLocal, ownsFromRoster, ownsWithStarted } from './lib/digest.mjs';
import { loadRuns } from './lib/runs.mjs';
import { loadReviewer, runReview } from './lib/review.mjs';
import { findTranscript, cutAtReview, findRecord, saveNewRecord, renderRecord, projectSet, reviewsDirFor } from './lib/record.mjs';

const arcRoot = fileURLToPath(new URL('..', import.meta.url));
const project = process.cwd();
const sessionId = process.argv[2] ?? process.env.CLAUDE_CODE_SESSION_ID;
if (!sessionId) throw new Error('no session id: pass one, or run this from inside a Claude Code session');

const reviewsDir = reviewsDirFor(project, arcRoot);
const existing = findRecord(reviewsDir, sessionId);
if (existing) {
    console.log(renderRecord(JSON.parse(readFileSync(existing, 'utf8'))));
    console.log(`\nAlready reviewed: ${existing}`);
    process.exit(0);
}

const transcriptPath = findTranscript(sessionId, join(homedir(), '.claude/projects'));
const entries = cutAtReview(loadTranscript(readFileSync(transcriptPath, 'utf8')));
const summary = summarizeTranscript(entries);
// The agent runs this session started appear in its digest as blocks; they get no review here.
const runs = loadRuns(transcriptPath);
const rosterPath = join(project, 'docs/team/ROSTER.md');
const roster = existsSync(rosterPath) ? readFileSync(rosterPath, 'utf8') : null;
let owns = roster ? ownsFromRoster(roster, summary.agent) : 'none: this project has no team yet; every session is a general session';
if (runs.length && roster) owns = ownsWithStarted(owns, roster, runs.map((r) => r.agent));
// One conversation is reviewed as one task; the founder may have given several.
const digest = buildDigest(entries, { id: sessionId.slice(0, 8), tasks: 1, owns, runs });

const digestPath = join(arcRoot, 'evals/local', projectSet(project), 'digests', `${sessionId.slice(0, 8)}.txt`);
assertLocal(digestPath, arcRoot);
mkdirSync(join(digestPath, '..'), { recursive: true });
writeFileSync(digestPath, digest.text);

const outcome = runReview({ digest: digest.text, reviewer: loadReviewer(arcRoot), cwd: tmpdir() });
const record = {
    session: sessionId,
    date: new Date(summary.endMs).toISOString().slice(0, 10),
    agent: summary.agent,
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
