// Adds the founder's marks to a review record.
// Usage: node scripts/mark-review.mjs <record file | session id> <rating 1-5> <fair|partly|wrong> [note]
// Run from the root folder of the project the session belonged to (ARC or another one).
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { findRecord, markRecord, renderRecord, reviewsDirFor } from './lib/record.mjs';

const [target, rating, fair, ...note] = process.argv.slice(2);
const path = existsSync(target) ? target : findRecord(reviewsDirFor(process.cwd(), fileURLToPath(new URL('..', import.meta.url))), target);
if (!path) throw new Error(`no review record for ${target}`);
console.log(renderRecord(markRecord(path, { rating: Number(rating), fair, note: note.join(' ') })));
console.log(`\nMarked: ${path}`);
