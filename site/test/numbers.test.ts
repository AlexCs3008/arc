// Every number a page shows comes from a content file: no digit is typed into the text of a page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

const site = join(import.meta.dirname, '..');

function sources(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
        e.isDirectory() ? sources(join(dir, e.name)) : e.name.endsWith('.tsx') ? [join(dir, e.name)] : [],
    );
}

// Text a reader sees: JSX text, and plain strings or template text placed directly as JSX children.
export function typedNumbers(file: string, text: string): string[] {
    const found: string[] = [];
    const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const visit = (node: ts.Node) => {
        let shown: string | null = null;
        if (ts.isJsxText(node)) shown = node.text;
        else if (
            (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) &&
            ts.isJsxExpression(node.parent)
        )
            shown = node.text;
        else if (ts.isTemplateExpression(node) && ts.isJsxExpression(node.parent))
            shown = [node.head.text, ...node.templateSpans.map((s) => s.literal.text)].join(' ');
        if (shown !== null && /\d(?!D\b)/.test(shown)) found.push(shown.trim());
        ts.forEachChild(node, visit);
    };
    visit(sf);
    return found;
}

test('the checker finds a typed number and ignores computed ones', () => {
    assert.deepEqual(typedNumbers('x.tsx', 'const a = <p>We ran 35 sessions</p>;'), ['We ran 35 sessions']);
    assert.deepEqual(typedNumbers('x.tsx', "const a = <p>{'v0.3'}</p>;"), ['v0.3']);
    assert.deepEqual(typedNumbers('x.tsx', 'const a = <p>The view in 3D</p>;'), []);
    assert.deepEqual(
        typedNumbers('x.tsx', 'const a = <p className="h2">Ran {n} sessions, step {i + 1}</p>;'),
        [],
    );
});

test('no page or component has a number typed into its text', () => {
    const files = [...sources(join(site, 'app')), ...sources(join(site, 'components'))];
    assert.ok(files.length > 10);
    const typed = files.flatMap((f) =>
        typedNumbers(f, readFileSync(f, 'utf8')).map((t) => `${relative(site, f)}: ${t}`),
    );
    assert.deepEqual(typed, []);
});
