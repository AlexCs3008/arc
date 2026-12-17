// Checks every quote in a research report against the snapshot it cites (scripts/lib/quotes.mjs).
// Usage: node scripts/check-quotes.mjs <report.md> [--root <snapshot folder>] [--json]
// The root defaults to research/local/horsemen/src. Exits 1 when any quote fails.
import { readFileSync } from 'node:fs';
import { checkReport } from './lib/quotes.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const rootAt = args.indexOf('--root');
const root = rootAt >= 0 ? args[rootAt + 1] : new URL('../research/local/horsemen/src', import.meta.url).pathname;
const report = args.find((a, i) => !a.startsWith('--') && (rootAt < 0 || i !== rootAt + 1));
if (!report) throw new Error('usage: check-quotes.mjs <report.md> [--root <snapshot folder>] [--json]');

const result = checkReport(readFileSync(report, 'utf8'), root);
if (json) console.log(JSON.stringify({ claims: result.claims, quotes: result.quotes, failed: result.problems.length }));
else {
    for (const p of result.problems) console.log(`FAIL ${report}:${p.at} ${p.problem}`);
    console.log(`claims ${result.claims} · quotes ${result.quotes} · failed ${result.problems.length}`);
}
process.exitCode = result.problems.length ? 1 : 0;
