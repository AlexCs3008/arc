// Runs Lighthouse (mobile) on the built site and saves the reports in evals/local/lighthouse/.
//   npm --prefix site run build && node scripts/site-lighthouse.mjs [path ...]
// With LIGHTHOUSE_URL set (for example the live site), it checks that address instead (W6.3).
// Fails when accessibility is under 95 or performance under 80 on any page (W5).
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'evals/local/lighthouse');
const paths = process.argv.slice(2).length
    ? process.argv.slice(2)
    : ['/', '/architecture', '/reviewer', '/evidence', '/changes'];
const PORT = 3200;
const remote = process.env.LIGHTHOUSE_URL?.replace(/\/+$/, '');
const base = remote ?? `http://localhost:${PORT}`;
const LIMITS = { accessibility: 95, performance: 80 };

mkdirSync(out, { recursive: true });
const server = remote
    ? null
    : spawn(join(root, 'site/node_modules/.bin/next'), ['start', '-p', String(PORT)], {
          cwd: join(root, 'site'),
          stdio: 'ignore',
      });
let failed = false;
try {
    for (let i = 0; i < 50; i++) {
        try {
            await fetch(`${base}/`);
            break;
        } catch {
            await new Promise((r) => setTimeout(r, 200));
        }
    }
    for (const path of paths) {
        const name = path === '/' ? 'home' : path.slice(1).replace(/\//g, '-');
        const file = join(out, `${name}.json`);
        execFileSync(join(root, 'site/node_modules/.bin/lighthouse'), [
            `${base}${path}`,
            '--output=json',
            `--output-path=${file}`,
            '--chrome-flags=--headless=new',
            '--only-categories=performance,accessibility,best-practices,seo',
            '--quiet',
        ]);
        const report = JSON.parse(readFileSync(file, 'utf8'));
        const scores = Object.fromEntries(Object.entries(report.categories).map(([k, c]) => [k, Math.round(c.score * 100)]));
        const low = Object.entries(LIMITS).filter(([k, min]) => scores[k] < min);
        if (low.length) failed = true;
        console.log(`${low.length ? 'FAIL' : 'ok  '} ${path} ${JSON.stringify(scores)}`);
        for (const [id, a] of Object.entries(report.audits)) {
            if (low.length && a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'manual') {
                console.log(`       ${id}: ${a.displayValue ?? a.score}`);
            }
        }
    }
} finally {
    server?.kill();
}
process.exit(failed ? 1 : 0);
