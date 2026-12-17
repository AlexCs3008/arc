// Prints the exposure of a proposal's rules over chosen sessions (scripts/lib/exposure.mjs, D-022).
// Usage: node scripts/exposure.mjs --rules arc/exposure/P-009.json --ids f2e75a80,4c2b2c3a
//        [--projects <folder of saved transcripts, default ~/.claude/projects>] [--detail]
//        node scripts/exposure.mjs --check     every rule file in arc/exposure against its schema
// Reads transcripts only; writes nothing; uses no model. Prints counts and session ids.
import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadTranscript } from './lib/transcript.mjs';
import { cutAtReview } from './lib/record.mjs';
import { loadRules, checkRuleFile, exposureOf, exposureLine, findByPrefix } from './lib/exposure.mjs';

const args = process.argv.slice(2);
const value = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);

if (args.includes('--check')) {
    const dir = new URL('../arc/exposure/', import.meta.url).pathname;
    const schema = join(dir, 'exposure.schema.json');
    let bad = 0;
    for (const name of readdirSync(dir).filter((n) => n.endsWith('.json') && !n.endsWith('.schema.json'))) {
        for (const p of checkRuleFile(join(dir, name), schema)) {
            console.log(`FAIL arc/exposure/${name} ${p}`);
            bad++;
        }
    }
    process.exit(bad ? 1 : 0);
}

const rulesPath = value('--rules');
const ids = (value('--ids') ?? '').split(',').filter(Boolean);
if (!rulesPath || !ids.length) throw new Error('usage: exposure.mjs --rules <file> --ids <id,id,...> [--projects <folder>] [--detail] | --check');
const projects = value('--projects') ?? join(homedir(), '.claude/projects');

const sessions = ids.map((id) => {
    const path = findByPrefix(id, projects);
    return { id, entries: path ? cutAtReview(loadTranscript(readFileSync(path, 'utf8'))) : null };
});
for (const rule of loadRules(rulesPath).rules) {
    const x = exposureOf(rule, sessions);
    console.log(exposureLine(rule, x));
    if (args.includes('--detail')) for (const s of x.perSession) console.log(`  ${s.id}: ${s.followed} of ${s.units}`);
}
