// Writes the digest of one saved transcript into evals/local/. The transcript may be a session
// or one agent run a session started (<session id>/subagents/agent-<id>.jsonl).
// Usage: node scripts/session-digest.mjs <transcript.jsonl> <evals set, e.g. ringostar> <project repo>
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { loadTranscript, parseJsonl } from './lib/transcript.mjs';
import { buildDigest, assertLocal, ownsFromRoster, ownsWithStarted } from './lib/digest.mjs';
import { loadRuns } from './lib/runs.mjs';

const root = new URL('..', import.meta.url).pathname;
const [transcript, set, repo] = process.argv.slice(2);
const isRun = basename(dirname(transcript)) === 'subagents';
const id = isRun ? basename(transcript).slice(6, 14) : basename(transcript).slice(0, 8);

const dataPath = join(root, 'evals', set, 'sessions.json');
const row = existsSync(dataPath) ? JSON.parse(readFileSync(dataPath, 'utf8')).sessions.find((s) => s.id === id) : null;

const entries = (isRun ? parseJsonl : loadTranscript)(readFileSync(transcript, 'utf8'));
const agent = isRun ? row?.agent ?? null : entries.findLast((e) => e.type === 'agent-setting')?.agentSetting ?? null;
const runs = isRun ? [] : loadRuns(transcript);
const rosterPath = join(repo, 'docs/team/ROSTER.md');
const roster = existsSync(rosterPath) ? readFileSync(rosterPath, 'utf8') : null;
let owns =
    row && !row.arc
        ? 'none: this session is from before the project had a team; no area was owned yet'
        : roster
          ? ownsFromRoster(roster, agent)
          : 'not available: the project has no roster';
if (runs.length && roster) owns = ownsWithStarted(owns, roster, runs.map((r) => r.agent));
const run = isRun ? { agent, parent: basename(dirname(dirname(transcript))).slice(0, 8) } : null;
const digest = buildDigest(entries, { id, tasks: isRun ? 1 : row?.logEntries ?? 0, owns, runs, run });
const out = join(root, 'evals/local', set, 'digests', `${id}.txt`);
assertLocal(out, root);
mkdirSync(join(out, '..'), { recursive: true });
writeFileSync(out, digest.text);
console.log(`${out} (${digest.tokens} tokens, estimated)`);
