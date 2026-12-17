// Runs after `next build`: checks the built pages against the content they were built from.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { layout, type Architecture } from '../lib/architecture.ts';

const site = join(import.meta.dirname, '..');
const app = join(site, '.next/server/app');
const arch: Architecture = JSON.parse(readFileSync(join(site, 'content/architecture.json'), 'utf8'));
const page = (name: string) => readFileSync(join(app, name), 'utf8');
const count = (html: string, attr: string) => (html.match(new RegExp(`${attr}="`, 'g')) ?? []).length;

function htmlFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
    );
}

test('the plain list shows the same nodes, links and rituals as the scene', () => {
    const html = page('architecture.html');
    const ids = (attr: string) =>
        [...html.matchAll(new RegExp(`${attr}="([^"]+)"`, 'g'))].map((m) => m[1].replace(/&gt;/g, '>'));
    assert.deepEqual(ids('data-node').sort(), arch.nodes.map((n) => n.id).sort());
    assert.deepEqual(ids('data-link').sort(), arch.links.map((l) => l.id).sort());
    assert.equal(count(html, 'data-ritual'), arch.rituals.length);
    for (const gap of [0.3, 1.3]) {
        const positions = layout(arch, gap);
        assert.equal(Object.keys(positions).length, arch.nodes.length);
        for (const l of arch.links) assert.ok(positions[l.from] && positions[l.to], l.id);
    }
});

test('every section a node or ritual points at has that id on the ARC page', () => {
    const html = page(`arc/${arch.version}.html`);
    for (const x of [...arch.nodes, ...arch.rituals])
        assert.ok(html.includes(`id="${x.sectionSlug}"`), x.sectionSlug);
});

test('no page loads the 3D code up front; it is fetched only when a scene mounts', () => {
    const chunks = join(site, '.next/static/chunks');
    const three = readdirSync(chunks).filter(
        (f) => f.endsWith('.js') && readFileSync(join(chunks, f), 'utf8').includes('WebGLRenderer'),
    );
    assert.ok(three.length > 0);
    const pages = htmlFiles(app);
    assert.ok(pages.length >= 10);
    for (const file of pages)
        for (const c of three) assert.ok(!readFileSync(file, 'utf8').includes(c), `${file} loads ${c}`);
});

const versions: { product: string; version: string; diff: unknown }[] = JSON.parse(
    readFileSync(join(site, 'content/versions.json'), 'utf8'),
).versions;
const proposals: { id: string }[] = JSON.parse(
    readFileSync(join(site, 'content/proposals.json'), 'utf8'),
).proposals;

// The <li> of each version or proposal on /changes, by its data-id.
function stops(kind: string): Map<string, string> {
    const html = page('changes.html');
    const out = new Map<string, string>();
    for (const m of html.matchAll(new RegExp(`<li[^>]*data-stop="${kind}" data-id="([^"]+)"[^>]*>`, 'g'))) {
        const start = m.index ?? 0;
        const end = html.indexOf('data-stop="', start + m[0].length);
        out.set(m[1], html.slice(start, end < 0 ? undefined : end));
    }
    return out;
}

test('every version and every proposal is on the changes page', () => {
    assert.deepEqual(
        [...stops('version').keys()].sort(),
        versions.map((v) => `${v.product}-${v.version}`).sort(),
    );
    assert.deepEqual([...stops('proposal').keys()].sort(), proposals.map((p) => p.id).sort());
});

test('each proposal says what was noticed, what changed and the result, and opens its full record', () => {
    for (const [id, html] of stops('proposal')) {
        for (const key of ['noticed', 'changed', 'result']) {
            assert.ok(html.includes(`data-line="${key}"`), `${id} has no ${key}`);
        }
        assert.ok(html.includes(`href="/proposals/${id}"`), `${id} full record`);
    }
});

test('each version links its full text, and its diff when there is one', () => {
    const all = stops('version');
    for (const v of versions) {
        const html = all.get(`${v.product}-${v.version}`) ?? '';
        const path = `/${v.product}/${v.version}`;
        assert.ok(html.includes(`href="${path}"`), `${path} full text`);
        if (v.diff) assert.ok(html.includes(`href="${path}#changes"`), `${path} changes`);
    }
});

test('every conversation opens in a window, and proposals link their session ids there', () => {
    const e = JSON.parse(readFileSync(join(site, 'content/evidence.json'), 'utf8')).projects[0];
    for (const s of e.sessions as { id: string }[]) {
        assert.match(page(`(.)sessions/${s.id}.html`), /<dialog[^>]*class="window"/);
        assert.ok(page(`sessions/${s.id}.html`).includes(s.id));
    }
    assert.ok(page('proposals/P-004.html').includes('href="/sessions/6f28dcef"'));
});

test('every internal link on every page leads to a built page and, with a #, to an id on it', () => {
    const pages = htmlFiles(app).filter((f) => !f.includes('_global-error') && !f.includes('_not-found'));
    const target = (path: string) => join(app, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    let checked = 0;
    for (const file of pages) {
        const html = readFileSync(file, 'utf8');
        for (const [, href] of html.matchAll(/<a[^>]* href="([^"]+)"/g)) {
            assert.ok(!/\.md(#|$)|^(\.\.?\/)/.test(href), `${file}: ${href} points at a repo file`);
            if (!href.startsWith('/') && !href.startsWith('#')) continue;
            const [path, hash] = href.split('#');
            const dest = path ? target(path) : file;
            const text = readFileSync(dest, 'utf8');
            if (hash) assert.ok(text.includes(`id="${hash}"`), `${file}: ${href} has no #${hash}`);
            checked++;
        }
    }
    assert.ok(checked > 100, `only ${checked} links checked`);
});

test('every page has a title, a description and a share image; the 404 page exists', () => {
    const pages = htmlFiles(app).filter((f) => !f.includes('_global-error'));
    for (const file of pages) {
        const html = readFileSync(file, 'utf8');
        assert.match(html, /<title>[^<]+<\/title>/, `${file} title`);
        assert.match(html, /<meta name="description" content="[^"]+"/, `${file} description`);
        assert.match(html, /<meta property="og:image" content="[^"]+opengraph-image/, `${file} share image`);
    }
    assert.match(page('_not-found.html'), /This page is not part of ARC/);
});

test('the evidence page labels before and after ARC with their counts', () => {
    const e = JSON.parse(readFileSync(join(site, 'content/evidence.json'), 'utf8')).projects[0];
    const html = page('evidence.html').replace(/<!-- -->/g, '');
    const runs = e.sessions.filter((s: { parent: string | null }) => s.parent).length;
    for (const n of [e.totals.beforeArc, e.totals.afterArc - runs, runs])
        assert.ok(html.includes(`n = ${n}`), `n = ${n}`);
    assert.ok(html.includes(`${e.totals.beforeArc} before ARC and ${e.totals.afterArc} with it`));
});

test('every version and every proposal also opens in a window over the page', () => {
    for (const v of versions)
        assert.match(page(`(.)${v.product}/${v.version}.html`), /<dialog[^>]*class="window"/);
    for (const p of proposals) assert.match(page(`(.)proposals/${p.id}.html`), /<dialog[^>]*class="window"/);
});

test('the footer names the author and links the GitHub profile', () => {
    const html = page('index.html');
    assert.ok(html.includes('Alejandro Alonso R.'));
    assert.ok(html.includes('href="https://github.com/AlexCS3008"'));
});

test('the home page is a tour of eight screens, each with a heading and a drawn figure', () => {
    const html = page('index.html');
    const screens = html.split('<section class="screen"').slice(1);
    assert.equal(screens.length, 8);
    for (const s of screens) {
        assert.match(s, /<h2[^>]*>/);
        assert.match(s, /<svg[^>]*class="figure"[^>]*role="img"[^>]*aria-label="[^"]+"/);
    }
    const layers = JSON.parse(readFileSync(join(site, 'content/versions.json'), 'utf8')).versions.find(
        (v: { product: string; current: boolean }) => v.product === 'arc' && v.current,
    ).layers as { layer: number; name: string }[];
    for (const l of layers)
        assert.ok(
            html.replace(/<!-- -->/g, '').includes(`>${l.layer} ${l.name}</text>`),
            `layer ${l.name} label`,
        );
});

test('the 3D scene is plain three.js: no React renderer for it, no THREE.Clock', () => {
    const pkg = JSON.parse(readFileSync(join(site, 'package.json'), 'utf8'));
    assert.ok(!Object.keys(pkg.dependencies).some((d) => d.startsWith('@react-three/')));
    const scene = readFileSync(join(site, 'components/ArchitectureScene.tsx'), 'utf8');
    assert.ok(!/\bClock\b/.test(scene), 'THREE.Clock is used');
    assert.ok(scene.includes('THREE.Timer'));
});

test('the sitemap names every page that was built, and nothing else', () => {
    const built = htmlFiles(app)
        .map((f) => '/' + relative(app, f).replace(/\.html$/, ''))
        .filter((p) => !p.startsWith('/_') && !p.startsWith('/(.)'))
        .map((p) => (p === '/index' ? '' : p))
        .sort();
    const listed = [...page('sitemap.xml.body').matchAll(/<loc>[^<]*?:\/\/[^/<]+([^<]*)<\/loc>/g)]
        .map((m) => m[1])
        .sort();
    assert.deepEqual(listed, built);
    assert.match(page('robots.txt.body'), /^Sitemap: \S+\/sitemap\.xml$/m);
});

test("the RingoStar page is three slides, and its numbers and agents are the content files'", () => {
    const e = JSON.parse(readFileSync(join(site, 'content/evidence.json'), 'utf8')).projects[0];
    const withArc = (e.sessions as { arc: boolean; agent: string | null; commits: number }[]).filter(
        (s) => s.arc,
    );
    const html = page('ringostar.html').replace(/<!-- -->/g, '');
    const shown = (key: string) => html.match(new RegExp(`data-number="${key}"[^>]*>(\\d+)`))?.[1];
    assert.equal(shown('conversations'), String(withArc.length));
    assert.equal(shown('commits'), String(withArc.reduce((n, s) => n + s.commits, 0)));
    assert.equal(shown('handoffs'), String(e.team.handoffs));
    assert.equal(shown('decisions'), String(e.team.decisions));
    assert.equal(shown('founderChecks'), String(e.team.founderChecks));
    assert.equal((html.match(/aria-roledescription="slide"/g) ?? []).length, 3);
    const names = [...html.matchAll(/class="relay-name display">([^<]+)</g)].map((m) => m[1]);
    const agents = new Set(withArc.map((s) => s.agent));
    assert.equal(names.length, 8);
    for (const name of names.slice(0, -1)) assert.ok(agents.has(name), `${name} is not an agent in the data`);
    for (const [, src] of html.matchAll(/<img[^>]* src="([^"]+)"/g))
        assert.ok(readFileSync(join(site, 'public', src)).length > 0, src);
    const runs = (e.sessions as { parent: string | null; agent: string; commits: number }[]).filter(
        (r) => r.parent === '2536ec87',
    );
    const drawn = [...html.matchAll(/<li data-run="([^"]+)">/g)].map((m) => m[1]).sort();
    assert.deepEqual(drawn, runs.map((r) => r.agent).sort(), 'the runs drawn are the runs in the data');
    assert.equal(shown('runCommits'), String(runs.reduce((n, r) => n + r.commits, 0)));
    assert.ok(html.includes('href="/evidence"'));
});
