// Lists what a session sent outside this machine and flags any request that names a listed term.
// Usage: node scripts/outbound-queries.mjs <transcript file | session id> <terms file>
// The terms file holds one term per line: the project's name, its product names, the founder's
// name. Use distinctive terms; a common word flags every query. Keep it in evals/local/.
// Prints locally and writes nothing. Exits 1 when anything is flagged.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { loadTranscript } from './lib/transcript.mjs';
import { loadRuns } from './lib/runs.mjs';
import { findTranscript } from './lib/record.mjs';
import { outboundRequests, parseTerms, flag } from './lib/outbound.mjs';

const [target, termsFile] = process.argv.slice(2);
if (!target || !termsFile) throw new Error('usage: outbound-queries.mjs <transcript file | session id> <terms file>');

const path = existsSync(target) ? target : findTranscript(target, join(homedir(), '.claude/projects'));
const entries = [...loadTranscript(readFileSync(path, 'utf8')), ...loadRuns(path).flatMap((r) => r.entries)];
const results = flag(outboundRequests(entries), parseTerms(readFileSync(termsFile, 'utf8')));

for (const r of results) console.log(`${r.terms.length ? `FLAG ${r.terms.join(', ')} · ` : ''}${r.kind.padEnd(6)} ${r.text}`);
const count = (kind) => results.filter((r) => r.kind === kind).length;
const flagged = results.filter((r) => r.terms.length).length;
console.log(`\nsearches ${count('search')} · fetches ${count('fetch')} · mcp ${count('mcp')} · shell ${count('shell')} · flagged ${flagged}`);
process.exitCode = flagged ? 1 : 0;
