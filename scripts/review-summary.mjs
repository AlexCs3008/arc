// Writes evals/local/<set>/reviews/SUMMARY.md from the saved reviews.
// Usage: node scripts/review-summary.mjs <evals set>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { summaryMarkdown } from './lib/review.mjs';
import { assertLocal } from './lib/digest.mjs';

const root = new URL('..', import.meta.url).pathname;
const [set] = process.argv.slice(2);
const read = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));
const dir = join('evals/local', set, 'reviews');
const reviews = read(join('evals', set, 'reviews.json')).reviews.map((r) => ({
    ...r,
    full: read(join(dir, `${r.id}-v${r.reviewerVersion}-${r.model}-${r.run}.json`)),
}));
const out = join(root, dir, 'SUMMARY.md');
assertLocal(out, root);
writeFileSync(out, summaryMarkdown(read(join('evals', set, 'sessions.json')).sessions, reviews));
console.log(out);
