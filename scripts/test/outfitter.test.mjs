import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, lstatSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const agentPath = join(root, 'arc/outfitter/outfitter.md');
const agent = readFileSync(agentPath, 'utf8');
const SECTIONS = ['Mission', 'Owns', 'Off-limits', 'Reads at start', 'Outfit', 'Refresh', 'Where to look', 'Rubric', 'Formats', 'Rules', 'End of session'];

test('the outfitter is an agent file: frontmatter with its name and a trigger', () => {
    const front = agent.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(front, 'frontmatter first');
    assert.match(front[1], /^name: outfitter$/m);
    assert.match(front[1], /^description: Use to /m);
});

test('its title carries the newest version in its changelog', () => {
    const version = agent.match(/^# Outfitter (v\d+\.\d+)$/m)?.[1];
    const newest = readFileSync(join(root, 'arc/outfitter/CHANGELOG.md'), 'utf8').match(/^## (v\d+\.\d+) · /m)?.[1];
    assert.ok(version);
    assert.equal(version, newest);
});

test('it has every section of the charter', () => {
    const headings = [...agent.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
    const missing = SECTIONS.filter((s) => !headings.some((h) => h === s || h.startsWith(`${s} (`)));
    assert.deepEqual(missing, []);
});

test('the user-level agent, where present, is a link to this file', () => {
    const link = join(homedir(), '.claude/agents/outfitter.md');
    if (!existsSync(link)) return;
    assert.ok(lstatSync(link).isSymbolicLink(), `${link} is a copy; it should be a link`);
    assert.equal(realpathSync(link), realpathSync(agentPath));
});

test('what the reviewer is told the outfitter may write is what its instructions say (P-014)', async () => {
    const { OUTFITTER_OWNS } = await import('../lib/digest.mjs');
    for (const named of ['TOOLKIT.md', 'docs/team/<name>/toolkit/', 'Reads at start', 'mcpServers', 'INBOX.md']) {
        assert.ok(OUTFITTER_OWNS.includes(named), `the reviewer's line names ${named}`);
        assert.ok(agent.includes(named), `outfitter.md still names ${named}`);
    }
    assert.match(agent, /Commit your files through the hook/);
    assert.match(agent, /Recommend; never install\. Never run, build, import or clone/);
});
