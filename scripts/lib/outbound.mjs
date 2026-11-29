// What a session sent outside this machine: web searches, fetched addresses, MCP tool calls and
// shell commands that name an address. Used to check that the outfitter's queries never name
// the project (roadmap T1).

const text = (value) => (typeof value === 'string' ? value : JSON.stringify(value ?? ''));

function outbound(name, input) {
    if (name === 'WebSearch') return { kind: 'search', text: text(input.query) };
    if (name === 'WebFetch') return { kind: 'fetch', text: text(input.url) };
    if (name.startsWith('mcp__')) return { kind: 'mcp', text: `${name} ${text(input)}` };
    if (name === 'Bash' && /\b(curl|wget)\b|https?:\/\//.test(text(input.command))) return { kind: 'shell', text: text(input.command) };
    return null;
}

// Every outbound request in the given entries, once per tool call.
export function outboundRequests(entries) {
    const seen = new Set();
    const requests = [];
    for (const e of entries) {
        if (e.type !== 'assistant') continue;
        for (const c of e.message?.content ?? []) {
            if (c.type !== 'tool_use' || seen.has(c.id)) continue;
            seen.add(c.id);
            const request = outbound(c.name, c.input ?? {});
            if (request) requests.push(request);
        }
    }
    return requests;
}

// One term per line; blank lines and lines starting with # are skipped.
export function parseTerms(fileText) {
    return fileText.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
}

// Case, spaces and punctuation are ignored, so "ringo_star" also finds "Ringo Star".
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

export function flag(requests, terms) {
    const wanted = terms.map((t) => [t, squash(t)]).filter(([, s]) => s);
    return requests.map((r) => ({ ...r, terms: wanted.filter(([, s]) => squash(r.text).includes(s)).map(([t]) => t) }));
}
