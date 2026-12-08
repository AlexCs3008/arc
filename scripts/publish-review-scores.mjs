// Adds the scores of a project's review records, and of the second reviews saved beside them
// (P-016), to evals/<set>/reviews.json, the file the website reads: numbers only. The words of a review, and the founder's marks, stay where they
// are (D-010). A record already there is not added twice.
// Usage: node scripts/publish-review-scores.mjs <set>
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SCORES } from './lib/review.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const [set] = process.argv.slice(2);
if (!set) throw new Error('usage: node scripts/publish-review-scores.mjs <set>');

const recordsDir = join(root, 'evals/local', set, 'records');
const outPath = join(root, 'evals', set, 'reviews.json');
const out = JSON.parse(readFileSync(outPath, 'utf8'));
// The file names models as the founder types them: sonnet, not claude-sonnet-5-5.
const alias = (model) => /claude-([a-z]+)-/.exec(model)?.[1] ?? model;
const keyOf = (r) => `${r.id}|${r.reviewerVersion}|${r.model}|${r.run}`;
const have = new Set(out.reviews.map(keyOf));

let added = 0;
const add = (record, run) => {
    const row = { id: (record.run ?? record.session).slice(0, 8), reviewerVersion: record.reviewerVersion, model: alias(record.model), run, costUsd: record.costUsd };
    for (const score of SCORES) if (record.review.scores[score]) row[score] = record.review.scores[score].score;
    if (have.has(keyOf(row))) return;
    have.add(keyOf(row));
    out.reviews.push(row);
    added++;
};
const jsonIn = (dir) => readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => [f, JSON.parse(readFileSync(join(dir, f), 'utf8'))]);
const fromRecords = new Set();
for (const [, record] of jsonIn(recordsDir)) {
    add(record, 1);
    fromRecords.add(keyOf({ id: (record.run ?? record.session).slice(0, 8), reviewerVersion: record.reviewerVersion, model: alias(record.model), run: 1 }));
}
// A second review is a whole record named <id>-v<version>-<model>-<n>.json. When the record
// itself came from the same version and model, the second review is run n + 1.
for (const [file, record] of jsonIn(join(root, 'evals/local', set, 'reviews'))) {
    const n = Number(/-(\d+)\.json$/.exec(file)?.[1]);
    if (!record.session || !n) continue;
    const first = { id: (record.run ?? record.session).slice(0, 8), reviewerVersion: record.reviewerVersion, model: alias(record.model), run: 1 };
    add(record, fromRecords.has(keyOf(first)) ? n + 1 : n);
}
writeFileSync(outPath, JSON.stringify(out, null, 1) + '\n');
console.log(`${added} added, ${out.reviews.length} reviews in ${outPath}`);
