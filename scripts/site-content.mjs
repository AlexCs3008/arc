// Writes the website's content files from the allowlisted files (D-012, D-014).
//   node scripts/site-content.mjs           regenerate site/content/
//   node scripts/site-content.mjs --check   fail if site/content/ is stale, off its schemas, or leaks
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { generate, leaks, privateLinesOf } from './lib/site-content.mjs';
import { validate } from './lib/validate.mjs';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'site/content');
const check = process.argv.includes('--check');
const { files, allowlist } = generate(root);

const problems = leaks(files, { deny: allowlist.deny, privateLines: privateLinesOf(root) });
for (const [name, data] of Object.entries(files)) {
    const schemaPath = join(out, name.replace(/\.json$/, '.schema.json'));
    if (!existsSync(schemaPath)) {
        problems.push(`${name} has no schema`);
        continue;
    }
    for (const p of validate(data, JSON.parse(readFileSync(schemaPath, 'utf8'))).slice(0, 10)) problems.push(`${name} ${p}`);
}
for (const p of problems) console.log(`FAIL site content: ${p}`);
if (problems.length) process.exit(1);

let stale = false;
mkdirSync(out, { recursive: true });
for (const [name, data] of Object.entries(files)) {
    const text = JSON.stringify(data, null, 2) + '\n';
    const path = join(out, name);
    const same = existsSync(path) && readFileSync(path, 'utf8') === text;
    if (check && !same) {
        console.log(`FAIL site/content/${name} is stale; run node scripts/site-content.mjs`);
        stale = true;
    }
    if (!check && !same) writeFileSync(path, text);
}
process.exit(stale ? 1 : 0);
