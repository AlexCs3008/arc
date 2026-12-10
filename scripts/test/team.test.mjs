import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inboxRow, founderBoxes, decisionFiles } from '../lib/team.mjs';

test('inbox lines are counted by who sent them, and nothing but counts comes out', () => {
    const text = [
        '# Audio inbox',
        '- 2026-12-01 · from manager · a secret task (why: x)',
        '- 2026-12-02 · from content · another → done',
        '- 2026-12-03 · from hr · charter changed',
        '  a wrapped line · from audio · not a new item',
        '- not dated · from manager · ignored',
    ].join('\n');
    assert.deepEqual(inboxRow('audio', text, ['audio', 'content', 'manager']), {
        agent: 'audio',
        lines: 3,
        fromManager: 1,
        fromAgents: 1,
        fromOthers: 1,
    });
});

test('founder boxes and decision files are counted', () => {
    assert.equal(founderBoxes('- [ ] **Founder:** look\n- [x] **Founder:** ok\n- [ ] built'), 2);
    assert.equal(decisionFiles(['D-001-a.md', 'D-002-b.md', 'README.md', 'D-3-x.md']), 2);
});
