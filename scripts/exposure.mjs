// Prints the exposure of a proposal's rules over chosen sessions (scripts/lib/exposure.mjs, D-022).
// Usage: node scripts/exposure.mjs --rules arc/exposure/P-009.json --ids f2e75a80,4c2b2c3a
//        [--projects <folder of saved transcripts, default ~/.claude/projects>]
// Reads transcripts only; writes nothing; uses no model. Prints counts and session ids.
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadTranscript } from './lib/transcript.mjs';
import { cutAtReview } from './lib/record.mjs';
import { loadRules, exposureOf, exposureLine, findByPrefix } from './lib/exposure.mjs';

const args = process.argv.slice(2);
const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const rulesPath = value('--rules');
const ids = (value('--ids') ?? '').split(',').filter(Boolean);
if (!rulesPath || !ids.length) throw new Error('usage: exposure.mjs --rules <file> --ids <id,id,...> [--projects <folder>]');
const projects = value('--projects') ?? join(homedir(), '.claude/projects');

const sessions = ids.map((id) => {
    const path = findByPrefix(id, projects);
    return { id, entries: path ? cutAtReview(loadTranscript(readFileSync(path, 'utf8'))) : null };
});
for (const rule of loadRules(rulesPath).rules) console.log(exposureLine(rule, exposureOf(rule, sessions)));
