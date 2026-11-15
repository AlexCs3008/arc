// Writes the digest of one saved transcript into evals/local/.
// Usage: node scripts/session-digest.mjs <transcript.jsonl> <evals set, e.g. ringostar> <project repo>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import { loadTranscript } from './lib/transcript.mjs';
import { buildDigest, assertLocal, ownsFromRoster } from './lib/digest.mjs';

const root = new URL('..', import.meta.url).pathname;
const [transcript, set, repo] = process.argv.slice(2);
const id = basename(transcript).slice(0, 8);

const dataPath = join(root, 'evals', set, 'sessions.json');
const row = existsSync(dataPath) ? JSON.parse(readFileSync(dataPath, 'utf8')).sessions.find((s) => s.id === id) : null;

const entries = loadTranscript(readFileSync(transcript, 'utf8'));
const agent = entries.findLast((e) => e.type === 'agent-setting')?.agentSetting ?? null;
const rosterPath = join(repo, 'docs/team/ROSTER.md');
const owns =
    row && !row.arc
        ? 'none: this session is from before the project had a team; no area was owned yet'
        : existsSync(rosterPath)
          ? ownsFromRoster(readFileSync(rosterPath, 'utf8'), agent)
          : 'not available: the project has no roster';
const digest = buildDigest(entries, { id, tasks: row?.logEntries ?? 0, owns });
const out = join(root, 'evals/local', set, 'digests', `${id}.txt`);
assertLocal(out, root);
mkdirSync(join(out, '..'), { recursive: true });
writeFileSync(out, digest.text);
console.log(`${out} (${digest.tokens} tokens, estimated)`);
