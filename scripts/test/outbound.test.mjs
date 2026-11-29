import { test } from 'node:test';
import assert from 'node:assert/strict';
import { outboundRequests, parseTerms, flag } from '../lib/outbound.mjs';

const call = (id, name, input) => ({ type: 'assistant', message: { id, content: [{ type: 'tool_use', id, name, input }] } });

const session = [
    { type: 'user', message: { content: 'Outfit audio' } },
    call('1', 'Read', { file_path: '/p/docs/team/audio/NOTES.md' }),
    call('2', 'WebSearch', { query: 'SwiftUI audio playback tests' }),
    call('3', 'WebFetch', { url: 'https://github.com/example/audio-kit', prompt: 'last release?' }),
    call('4', 'Bash', { command: 'ls docs/team' }),
    call('5', 'Bash', { command: 'curl -s https://registry.example.org/pkg' }),
    call('6', 'mcp__docs__search', { q: 'AVAudioEngine latency' }),
    call('3', 'WebFetch', { url: 'https://github.com/example/audio-kit' }),
];

test('lists searches, fetched addresses, MCP calls and shell commands with an address, once each', () => {
    assert.deepEqual(outboundRequests(session).map((r) => r.kind), ['search', 'fetch', 'shell', 'mcp']);
    assert.equal(outboundRequests(session)[1].text, 'https://github.com/example/audio-kit');
});

test('a clean session flags nothing', () => {
    const results = flag(outboundRequests(session), parseTerms('# project terms\nringo_star\n\nJane Founder\n'));
    assert.equal(results.filter((r) => r.terms.length).length, 0);
});

test('a query that names the project is flagged, whatever its case and spacing', () => {
    const planted = [...session, call('7', 'WebSearch', { query: 'Ringo Star audio engine' }), call('8', 'WebFetch', { url: 'https://x.dev/?q=RINGO-STAR' })];
    const results = flag(outboundRequests(planted), parseTerms('ringo_star\n'));
    assert.deepEqual(results.filter((r) => r.terms.length).map((r) => r.text), ['Ringo Star audio engine', 'https://x.dev/?q=RINGO-STAR']);
});
