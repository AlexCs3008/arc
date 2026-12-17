import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { headings, sectionIn } from '../lib/toc.ts';

test('the contents list takes level-two headings and skips those inside code blocks', () => {
    const md = '# Title\n\n## One `a`\ntext\n```\n## Not this\n```\n### Deeper\n## **Two**\n';
    assert.deepEqual(headings(md), [
        { id: 'one-a', text: 'One a' },
        { id: 'two', text: 'Two' },
    ]);
});

test('every heading of the ARC text appears in its contents list once', () => {
    const versions: { product: string; text: string }[] = JSON.parse(
        readFileSync(join(import.meta.dirname, '../content/versions.json'), 'utf8'),
    ).versions;
    const arc = versions.find((v) => v.product === 'arc');
    const items = headings(arc?.text ?? '');
    assert.ok(items.some((h) => h.text === 'Principles'));
    assert.ok(!items.some((h) => h.text === 'Where things live'), 'a heading inside a template');
    assert.equal(new Set(items.map((h) => h.id)).size, items.length);
});

// Enough of the DOM to find an element by id below a root, depth first.
type Fake = { id: string; querySelector(selector: string): Fake | null };
function el(id: string, children: Fake[] = []): Fake {
    return {
        id,
        querySelector(selector) {
            const want = /^\[id="(.*)"\]$/.exec(selector)?.[1].replace(/\\(.)/g, '$1');
            for (const c of children) {
                const found = c.id === want ? c : c.querySelector(selector);
                if (found) return found;
            }
            return null;
        },
    };
}

test('a contents entry finds its section inside its own reader, not on the page under a window', () => {
    const behind = el('scores');
    const inWindow = el('scores');
    const reader = el('', [el('full-text', [inWindow])]);
    const page = el('', [el('main', [behind]), el('dialog', [reader])]);
    assert.equal(sectionIn(page, 'scores'), behind, 'what a lookup across the document finds');
    assert.equal(sectionIn(reader, 'scores'), inWindow);
    assert.equal(sectionIn(el('', [el('a"b')]), 'a"b')?.id, 'a"b');
});

test('the contents list and the window never look a section up across the whole document', () => {
    for (const file of ['components/Contents.tsx', 'components/Window.tsx']) {
        const code = readFileSync(join(import.meta.dirname, '..', file), 'utf8');
        assert.ok(!code.includes('getElementById'), file);
    }
});
