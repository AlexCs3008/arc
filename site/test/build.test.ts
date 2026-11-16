// Runs after `next build`: checks the built pages against the content they were built from.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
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
