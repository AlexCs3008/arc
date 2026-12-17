import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { buildArchitecture, sections, slug, parseIntro, matches, diffLines, parseProposal, parseChangelog, publicLinks, generate, leaks, privateLinesOf } from '../lib/site-content.mjs';

const SECRET = 'SECRET-LINE-that-must-never-reach-the-site-because-it-is-private';

function fixture(overrides = {}) {
    const root = mkdtempSync(join(tmpdir(), 'arc-site-'));
    const files = {
        'site/allowlist.json': JSON.stringify({
            paths: [
                { pattern: 'arc/versions/v*.md', decision: 'D-012' },
                { pattern: 'arc/CHANGELOG.md', decision: 'D-012' },
                { pattern: 'arc/proposals/P-*.md', decision: 'D-012' },
                { pattern: 'evals/demo/sessions.json', decision: 'D-012' },
            ],
            redactions: [{ file: 'arc/versions/v*.md', text: '`private/guide.md`', reason: 'a path in a private folder' }],
            deny: ['Hidden Folder'],
        }),
        'arc/versions/v0.1.md': '# ARC\n\n## The layers\n\n| 0 | Foundation | git | first |\n\nSee `private/guide.md`.\nSee [the study](../../research/study.md).\n',
        'arc/versions/v0.2.md': '# ARC\n\n## The layers\n\n| 0 | Foundation | git, checks | first |\n\nSee `private/guide.md`.\nNew line.\n',
        'arc/CHANGELOG.md': '# ARC changelog\n\n## v0.2 · 2026-12-01 · Second\n\n- Proposals: [P-001](proposals/P-001-x.md).\n\n## v0.1 · 2026-10-20 · First\n\nNone.\n',
        'arc/proposals/P-001-x.md': '# P-001 · 2026-11-30 · A change\n- **Status:** applied in v0.2 (approved)\n- **Observation:** seen in `research/study.md`\n  and more.\n- **Change:** this.\n',
        'arc/ARC.md': `not allowlisted ${SECRET}\n`,
        'research/study.md': `${SECRET}\n`,
        'docs/log/entry.md': `${SECRET}\n`,
        'evals/demo/sessions.json': JSON.stringify({ sessions: [{ id: 'a', parent: null, agent: 'manager', arc: true, costUsd: 1, secretField: SECRET }], logEntries: [] }),
        'evals/demo/other.json': JSON.stringify({ text: SECRET }),
        'evals/local/demo/digest.txt': `${SECRET}\n`,
        ...overrides,
    };
    for (const [path, text] of Object.entries(files)) {
        mkdirSync(dirname(join(root, path)), { recursive: true });
        writeFileSync(join(root, path), text);
    }
    return root;
}

test('patterns match one folder and a name with one star', () => {
    assert.ok(matches('arc/versions/v*.md', 'arc/versions/v0.1.md'));
    assert.ok(!matches('arc/versions/v*.md', 'arc/versions/old/v0.1.md'));
    assert.ok(!matches('arc/versions/v*.md', 'arc/versions/SHA256SUMS'));
    assert.ok(matches('arc/CHANGELOG.md', 'arc/CHANGELOG.md'));
    assert.ok(!matches('arc/CHANGELOG.md', 'arc/reviewer/CHANGELOG.md'));
});

test('nothing outside the allowlist is opened or reaches the output', () => {
    const root = fixture();
    const { files, opened } = generate(root);
    for (const path of opened) assert.ok(!/^(research|docs|evals\/local)\//.test(path) && path !== 'arc/ARC.md', path);
    assert.ok(!opened.includes('evals/demo/other.json'));
    assert.ok(!JSON.stringify(files).includes('SECRET-LINE'));
});

test('redactions apply, and a rule that no longer matches fails', () => {
    const { files } = generate(fixture());
    const v1 = files['versions.json'].versions.find((v) => v.version === '0.1');
    assert.match(v1.text, /\[removed: a path in a private folder\]/);
    assert.ok(!v1.text.includes('private/guide.md'));
    assert.equal(files['meta.json'].redactions.length, 2);
    assert.ok(!JSON.stringify(files['meta.json']).includes('private/guide.md'));
    const v2 = files['versions.json'].versions.find((v) => v.version === '0.2');
    assert.ok(!v2.text.includes('private/guide.md'));
    const root = fixture({ 'arc/versions/v0.1.md': '# ARC\n\nThe path was taken out.\n', 'arc/versions/v0.2.md': '# ARC\n' });
    assert.throws(() => generate(root), /no longer matches/);
});

test('links to private files become plain text; links to public files become routes', () => {
    const { files } = generate(fixture());
    const [v1, v2] = files['versions.json'].versions;
    assert.match(v1.text, /See the study\./);
    assert.match(v2.notes, /\[P-001\]\(\/proposals\/P-001\)/);
    assert.equal(publicLinks('[a](https://x.org/y)', 'arc/a.md', () => null), '[a](https://x.org/y)');
});

test('versions carry layers, the changelog entry and a diff from the one before', () => {
    const { files } = generate(fixture());
    const [v1, v2] = files['versions.json'].versions;
    assert.equal(v1.diff, null);
    assert.equal(v2.current, true);
    assert.deepEqual(v2.proposals, ['P-001']);
    assert.equal(v2.layers[0].what, 'git, checks');
    assert.equal(v2.diff.added, 2);
    assert.equal(v2.diff.removed, 2);
});

test('only the named session fields are copied', () => {
    const { files } = generate(fixture());
    const row = files['evidence.json'].projects[0].sessions[0];
    assert.equal(row.secretField, undefined);
    assert.equal(row.agent, 'manager');
    assert.equal(files['evidence.json'].projects[0].totals.afterArc, 1);
    assert.equal(files['evidence.json'].projects[0].team, null);
});

test('a project\'s team file becomes four counts', () => {
    const team = { inboxes: [{ agent: 'a', lines: 3, fromManager: 1, fromAgents: 2, fromOthers: 0 }, { agent: 'b', lines: 1, fromManager: 1, fromAgents: 0, fromOthers: 0 }], counts: [{ decisions: 5, founderBoxes: 7 }] };
    const root = fixture({ 'evals/demo/team.json': JSON.stringify(team) });
    const allowlist = JSON.parse(readFileSync(join(root, 'site/allowlist.json'), 'utf8'));
    allowlist.paths.push({ pattern: 'evals/demo/team.json', decision: 'D-012' });
    writeFileSync(join(root, 'site/allowlist.json'), JSON.stringify(allowlist));
    assert.deepEqual(generate(root).files['evidence.json'].projects[0].team, { handoffs: 4, handoffsBetweenAgents: 2, decisions: 5, founderChecks: 7 });
});

test('a proposal is read field by field', () => {
    const p = parseProposal(readFileSync(join(fixture(), 'arc/proposals/P-001-x.md'), 'utf8'));
    assert.equal(p.status, 'applied');
    assert.deepEqual(p.appliedIn, { product: 'arc', version: '0.2' });
    assert.deepEqual(p.fields.map((f) => f.label), ['Observation', 'Change']);
    assert.equal(p.fields[0].text, 'seen in `research/study.md`\nand more.');
});

test('changelog entries list the proposals they name', () => {
    const [e, none] = parseChangelog(
        '# x\n\n## v1.1 · 2027-01-01 · T\n\nFrom P-009.\n\n- Proposals: [P-002](p/P-002-a.md),\n  [P-003](p/P-003-b.md), P-002.\n- P-007 was kept, without a change of text.\n\n## v1.0 · 2026-12-01 · S\n\n- Proposals: none.\n',
    );
    assert.deepEqual(e.proposals, ['P-002', 'P-003']);
    assert.deepEqual(none.proposals, []);
});

test('diff hunks keep three lines of context', () => {
    const a = Array.from({ length: 20 }, (_, i) => `line ${i}`).join('\n');
    const b = a.replace('line 10', 'line ten');
    const d = diffLines(a, b);
    assert.equal(d.hunks.length, 1);
    assert.equal(d.hunks[0].lines.length, 8);
    assert.deepEqual(d.hunks[0].lines.filter((l) => l.op !== ' ').map((l) => l.op + l.text), ['-line 10', '+line ten']);
});

test('the leak check catches a home path, an e-mail, a denied name and a line from evals/local', () => {
    const root = fixture();
    const privateLines = privateLinesOf(root);
    const bad = (text) => leaks({ 'x.json': { text } }, { deny: ['Hidden Folder'], privateLines });
    assert.deepEqual(bad('all public'), []);
    assert.equal(bad('see /Users/someone/notes').length, 1);
    assert.equal(bad('write to person@example.com').length, 1);
    assert.equal(bad('in Hidden Folder/x').length, 1);
    assert.equal(bad(`quoted:\n${SECRET}`).length, 1);
});

test('every allowlist entry of the real site names a decision file that exists', () => {
    const root = new URL('../../', import.meta.url).pathname;
    const allowlist = JSON.parse(readFileSync(join(root, 'site/allowlist.json'), 'utf8'));
    const decisions = readdirSync(join(root, 'docs/decisions'));
    for (const { pattern, decision } of allowlist.paths) {
        assert.ok(decisions.some((d) => d.startsWith(`${decision}-`)), `${pattern}: ${decision} has no file`);
    }
    assert.ok(existsSync(join(root, 'site/content')));
});

test('every file in site/public is named by the allowlist', () => {
    const root = new URL('../../', import.meta.url).pathname;
    const { paths } = JSON.parse(readFileSync(join(root, 'site/allowlist.json'), 'utf8'));
    const files = readdirSync(join(root, 'site/public'), { recursive: true, withFileTypes: true })
        .filter((e) => e.isFile() && e.name !== '.DS_Store')
        .map((e) => join('site/public', e.parentPath.slice(join(root, 'site/public').length), e.name));
    assert.ok(files.length > 0);
    for (const f of files) assert.ok(paths.some(({ pattern }) => matches(pattern, f)), `${f} is not on the allowlist`);
});

test('the intro is the paragraphs before the first section', () => {
    assert.deepEqual(parseIntro('# ARC\n\nOne line\nwrapped.\n\nTwo.\n\n---\n\n## Later\nNo.\n'), ['One line wrapped.', 'Two.']);
});

const TEXT = '# ARC\n\n## The layers\n\n| 0 | Foundation | git | first |\n\n## Rituals\n\n### Start\nRead the notes\nfirst.\n\n```\n## Inside a fence\n```\n\n## After\nOther words.\n';
const VERSION = { version: '0.1', text: TEXT, layers: [{ layer: 0, name: 'Foundation', what: 'git', when: 'first' }] };
const model = (over = {}) => ({
    version: '0.1',
    nodes: [
        { id: 'a', label: 'A', kind: 'actor', layer: null, section: 'Start', quote: 'Read the notes first.' },
        { id: 'b', label: 'B', kind: 'file', layer: 0, section: 'After', quote: 'Other words.' },
    ],
    links: [{ from: 'a', to: 'b', kind: 'reads' }],
    rituals: [{ id: 'r', name: 'R', section: 'Rituals', quote: 'Read the notes', steps: [{ link: 'a>b', caption: 'c' }] }],
    ...over,
});

test('sections skip headings inside fenced code and end at the next heading of the same level', () => {
    const all = sections(TEXT);
    assert.ok(!all.some((s) => s.heading === 'Inside a fence'));
    assert.match(all.find((s) => s.heading === 'Rituals').body, /Read the notes/);
    assert.doesNotMatch(all.find((s) => s.heading === 'Rituals').body, /Other words/);
    assert.equal(slug('Layer 3 · Memory'), 'layer-3--memory');
    assert.equal(slug('`ROSTER.md`'), 'rostermd');
});

test('the architecture model is checked against the version text', () => {
    const a = buildArchitecture(model(), VERSION);
    assert.equal(a.nodes[0].sectionSlug, 'start');
    assert.equal(a.links[0].id, 'a>b');
    const fails = (over, re) => assert.throws(() => buildArchitecture(model(over), VERSION), re);
    fails({ nodes: [{ id: 'a', label: 'A', kind: 'actor', layer: null, section: 'Missing', quote: 'x' }, model().nodes[1]] }, /found 0/);
    fails({ nodes: [{ id: 'a', label: 'A', kind: 'actor', layer: null, section: 'Start', quote: 'Not said.' }, model().nodes[1]] }, /quote is not/);
    fails({ nodes: [{ id: 'a', label: 'A', kind: 'actor', layer: null, section: 'Inside a fence', quote: 'x' }, model().nodes[1]] }, /found 0/);
    fails({ links: [{ from: 'a', to: 'zz', kind: 'reads' }] }, /unknown node zz/);
    fails({ rituals: [{ id: 'r', name: 'R', section: 'Rituals', quote: 'Read', steps: [{ link: 'b>a', caption: 'c' }] }] }, /unknown link b>a/);
    fails({ nodes: [...model().nodes, { id: 'c', label: 'C', kind: 'file', layer: 7, section: 'After', quote: 'Other' }] }, /layer 7/);
});

test('a field label may wrap onto the next line', () => {
    const p = parseProposal('# P-009 · 2026-12-01 · T\n- **Status:** proposed\n- **Result (a long note that\n  wraps):** it worked\n  in the end.\n');
    assert.deepEqual(p.fields, [{ label: 'Result (a long note that wraps)', text: 'it worked\nin the end.' }]);
});
