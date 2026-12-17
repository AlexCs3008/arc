// Prints the exposure of a proposal's rules over chosen sessions (scripts/lib/exposure.mjs, D-022).
// Usage: node scripts/exposure.mjs --rules arc/exposure/P-009.json <which sessions> [--detail]
//   which sessions, one of:
//     --ids f2e75a80,4c2b2c3a          these
//     --reviewed <set>                 those with a review record in evals/local/<set>/records/
//     --folder <transcripts folder>    every saved session of one project
//   narrowed by: --after <date> --before <date>   (when the session began; a date or a full time)
//   [--projects <folder of all saved transcripts, default ~/.claude/projects>]
//        node scripts/exposure.mjs --check     every rule file in arc/exposure against its schema
// With no choice of sessions it stops. Reads transcripts only; writes nothing; uses no model.
// Prints counts and session ids.
import { readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadTranscript } from './lib/transcript.mjs';
import { cutAtReview } from './lib/record.mjs';
import { loadRules, checkRuleFile, exposureOf, exposureLine, findByPrefix, idsInFolder, reviewedIds, inDates } from './lib/exposure.mjs';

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

const USAGE = 'usage: exposure.mjs --rules <file> (--ids <id,id> | --reviewed <set> | --folder <transcripts folder>) [--after <date>] [--before <date>] [--detail] | --check';
const rulesPath = value('--rules');
const projects = value('--folder') ?? value('--projects') ?? join(homedir(), '.claude/projects');
let ids;
let chosenBy;
if (value('--ids')) {
    ids = value('--ids').split(',').filter(Boolean);
    chosenBy = 'named';
} else if (value('--reviewed')) {
    ids = reviewedIds(new URL(`../evals/local/${value('--reviewed')}/records/`, import.meta.url).pathname);
    chosenBy = `reviewed in ${value('--reviewed')}`;
} else if (value('--folder')) {
    ids = idsInFolder(value('--folder'));
    chosenBy = 'every saved session of the folder';
}
if (!rulesPath || !ids?.length) throw new Error(USAGE);

const find = (id) => (value('--folder') ? (readdirSync(projects).find((n) => n.startsWith(id) && n.endsWith('.jsonl')) ?? null) : findByPrefix(id, projects));
const loaded = ids.map((id) => {
    const found = find(id);
    const path = found && value('--folder') ? join(projects, found) : found;
    return { id, entries: path ? cutAtReview(loadTranscript(readFileSync(path, 'utf8'))) : null };
});
const dates = { after: value('--after'), before: value('--before') };
const { kept, out } = inDates(loaded, dates);
const window = [dates.after && `from ${dates.after}`, dates.before && `before ${dates.before}`].filter(Boolean).join(', ');
console.log(`sessions: ${kept.length} (${chosenBy}${window ? `; began ${window}; ${out.length} outside the dates` : ''})`);
for (const rule of loadRules(rulesPath).rules) {
    const x = exposureOf(rule, kept);
    console.log(exposureLine(rule, x));
    if (args.includes('--detail')) for (const s of x.perSession) console.log(`  ${s.id}: ${s.followed} of ${s.units}`);
}
