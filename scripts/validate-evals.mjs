// Validates every evals/<set>/<name>.json that has a <name>.schema.json next to it.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { validate } from './lib/validate.mjs';
import { matchesSchema } from './lib/record.mjs';

const root = new URL('../evals/', import.meta.url).pathname;
let failed = false;
for (const dir of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const file of readdirSync(join(root, dir.name)).filter((f) => f.endsWith('.json'))) {
        if (file.endsWith('.schema.json')) continue;
        const path = join(root, dir.name, file);
        const schemaPath = path.replace(/\.json$/, '.schema.json');
        if (!existsSync(schemaPath)) {
            console.log(`FAIL ${path} has no schema`);
            failed = true;
            continue;
        }
        const problems = validate(JSON.parse(readFileSync(path, 'utf8')), JSON.parse(readFileSync(schemaPath, 'utf8')));
        for (const p of problems.slice(0, 10)) console.log(`FAIL ${dir.name}/${file} ${p}`);
        if (problems.length) failed = true;
    }
}
// Review records of this project.
const reviews = new URL('../docs/reviews/', import.meta.url).pathname;
if (existsSync(reviews)) {
    const schema = JSON.parse(readFileSync(new URL('../arc/reviewer/record.schema.json', import.meta.url), 'utf8'));
    for (const file of readdirSync(reviews).filter((f) => f.endsWith('.json'))) {
        const problems = matchesSchema(JSON.parse(readFileSync(join(reviews, file), 'utf8')), schema);
        for (const p of problems.slice(0, 10)) console.log(`FAIL docs/reviews/${file} ${p}`);
        if (problems.length) failed = true;
    }
}
process.exit(failed ? 1 : 0);
