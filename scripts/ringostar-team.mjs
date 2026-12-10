// How RingoStar's team works, as counts: inbox lines per agent, decision files, founder's boxes.
// Reads the project; writes only the output file.
// Usage: node scripts/ringostar-team.mjs <ringostar repo> <output.json>
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { inboxRow, founderBoxes, decisionFiles } from './lib/team.mjs';

const [repo, out] = process.argv.slice(2);
const teamDir = join(repo, 'docs/team');
const team = readdirSync(teamDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
const inboxes = team
    .filter((a) => existsSync(join(teamDir, a, 'INBOX.md')))
    .map((a) => inboxRow(a, readFileSync(join(teamDir, a, 'INBOX.md'), 'utf8'), team));
const roadmaps = ['docs/ROADMAP.md', 'docs/ROADMAP-done.md'].filter((f) => existsSync(join(repo, f)));
const counts = [
    {
        decisions: decisionFiles(readdirSync(join(repo, 'docs/decisions'))),
        founderBoxes: roadmaps.reduce((n, f) => n + founderBoxes(readFileSync(join(repo, f), 'utf8')), 0),
    },
];
writeFileSync(out, JSON.stringify({ inboxes, counts }, null, 1) + '\n');
console.log(`${inboxes.reduce((n, r) => n + r.lines, 0)} inbox lines, ${counts[0].decisions} decisions, ${counts[0].founderBoxes} founder's boxes -> ${out}`);
