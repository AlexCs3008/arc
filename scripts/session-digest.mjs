// Writes the digest of one saved transcript into evals/local/.
// Usage: node scripts/session-digest.mjs <transcript.jsonl> <evals set, e.g. ringostar>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import { parseJsonl } from './lib/transcript.mjs';
import { buildDigest, assertLocal } from './lib/digest.mjs';

const root = new URL('..', import.meta.url).pathname;
const [transcript, set] = process.argv.slice(2);
const id = basename(transcript).slice(0, 8);

const dataPath = join(root, 'evals', set, 'sessions.json');
const row = existsSync(dataPath) ? JSON.parse(readFileSync(dataPath, 'utf8')).sessions.find((s) => s.id === id) : null;

const digest = buildDigest(parseJsonl(readFileSync(transcript, 'utf8')), { id, tasks: row?.logEntries ?? 0 });
const out = join(root, 'evals/local', set, 'digests', `${id}.txt`);
assertLocal(out, root);
mkdirSync(join(out, '..'), { recursive: true });
writeFileSync(out, digest.text);
console.log(`${out} (${digest.tokens} tokens, estimated)`);
