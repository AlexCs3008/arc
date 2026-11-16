import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { headings } from '../lib/toc.ts';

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
