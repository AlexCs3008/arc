// Fails when a session log entry has no "Not verified" line (scripts/lib/log-entries.mjs).
// Usage: node scripts/check-log-entries.mjs [--all]
// Without --all, only entries dated from SINCE on are checked; older ones are never edited.
import { readFileSync, readdirSync } from 'node:fs';
import { problemsOf, isChecked } from './lib/log-entries.mjs';

const dir = new URL('../docs/log/', import.meta.url).pathname;
const all = process.argv.includes('--all');
const names = readdirSync(dir).filter((n) => (all ? n.endsWith('.md') : isChecked(n))).sort();
let bad = 0;
for (const name of names) {
    for (const p of problemsOf(readFileSync(dir + name, 'utf8'))) {
        console.log(`FAIL docs/log/${name}: ${p}`);
        bad++;
    }
}
if (all) console.log(`${bad} of ${names.length} entries fail`);
process.exitCode = bad ? 1 : 0;
