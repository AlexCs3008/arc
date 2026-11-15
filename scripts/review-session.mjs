// Reviews one digest. The full review (with the answers in words) goes to evals/local/;
// the scores go to evals/<set>/reviews.json.
// Usage: node scripts/review-session.mjs <session id> <evals set> [model]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadReviewer, runReview, scoreRow } from './lib/review.mjs';
import { assertLocal } from './lib/digest.mjs';

const root = new URL('..', import.meta.url).pathname;
const [id, set, model = 'sonnet'] = process.argv.slice(2);

const digest = readFileSync(join(root, 'evals/local', set, 'digests', `${id}.txt`), 'utf8');
const outcome = runReview({ digest, reviewer: loadReviewer(root), model, cwd: tmpdir() });

const scoresPath = join(root, 'evals', set, 'reviews.json');
const data = existsSync(scoresPath) ? JSON.parse(readFileSync(scoresPath, 'utf8')) : { reviews: [] };
const run = data.reviews.filter((r) => r.id === id && r.model === model && r.reviewerVersion === outcome.reviewerVersion).length + 1;

const fullPath = join(root, 'evals/local', set, 'reviews', `${id}-v${outcome.reviewerVersion}-${model}-${run}.json`);
assertLocal(fullPath, root);
mkdirSync(join(fullPath, '..'), { recursive: true });
writeFileSync(fullPath, JSON.stringify(outcome, null, 1) + '\n');

data.reviews.push(scoreRow(id, run, outcome));
writeFileSync(scoresPath, JSON.stringify(data, null, 1) + '\n');
console.log(`${fullPath}\ncost ${outcome.costUsd} dollars`);
