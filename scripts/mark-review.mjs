// Adds the founder's marks to a review record.
// Usage: node scripts/mark-review.mjs <record file | session id> <rating 1-5> <fair|partly|wrong> [note]
// Run from the project's root folder.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { findRecord, markRecord, renderRecord } from './lib/record.mjs';

const [target, rating, fair, ...note] = process.argv.slice(2);
const path = existsSync(target) ? target : findRecord(join(process.cwd(), 'docs/reviews'), target);
if (!path) throw new Error(`no review record for ${target}`);
console.log(renderRecord(markRecord(path, { rating: Number(rating), fair, note: note.join(' ') })));
console.log(`\nMarked: ${path}`);
