import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';

const site = new URL('../../site/', import.meta.url).pathname;
// test/ reads the build output on purpose; it is not part of the site.
const skip = new Set(['node_modules', '.next', 'content', 'test']);

function sources(dir) {
    return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        if (skip.has(e.name)) return [];
        const p = join(dir, e.name);
        return e.isDirectory() ? sources(p) : /\.(tsx?|mjs|js)$/.test(e.name) ? [p] : [];
    });
}

// Code standard 7: the site reads the repo only through site/content/.
test('no site source reads a file outside site/ or touches the file system', () => {
    const files = sources(site);
    assert.ok(files.length > 5);
    for (const file of files) {
        const text = readFileSync(file, 'utf8');
        for (const [, spec] of text.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
            assert.ok(!/^(node:)?fs(\/promises)?$/.test(spec), `${relative(site, file)} imports ${spec}`);
            if (spec.startsWith('.')) {
                const target = resolve(dirname(file), spec);
                assert.ok(!relative(site, target).startsWith('..'), `${relative(site, file)} imports ${spec}`);
            }
            assert.ok(!spec.startsWith('@/..'), `${relative(site, file)} imports ${spec}`);
        }
    }
});
