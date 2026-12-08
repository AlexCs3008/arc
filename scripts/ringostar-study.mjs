// Phase E1: numbers for every saved RingoStar session and log entry.
// Reads the project, its git history and its saved transcripts; writes only the output file.
// Usage: node scripts/ringostar-study.mjs <ringostar repo> <transcripts folder> <output.json>
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parseJsonl, loadTranscript, summarizeTranscript, summarizeLogEntry } from './lib/transcript.mjs';

const [repo, transcripts, out] = process.argv.slice(2);
const ARC_ADOPTED = '2026-10-20';
const day = (ms) => new Date(ms).toISOString().slice(0, 10);

const teamDir = join(repo, 'docs/team');
const agents = readdirSync(teamDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
// The agents ARC knows: the project's team, and the two that work in every project.
const hasCharter = (name) => agents.includes(name) || name === 'hr' || name === 'outfitter';
const ownerOf = (subject) => agents.find((a) => subject.startsWith(`${a}:`)) ?? null;

const commits = execFileSync('git', ['-C', repo, 'log', '--format=%aI\t%s'], { encoding: 'utf8' })
    .trim()
    .split('\n')
    .map((line) => {
        const [date, subject] = line.split('\t');
        return { ms: Date.parse(date), agent: ownerOf(subject) };
    });

const logEntries = [];
const readLogs = (dir, agent) => {
    if (!existsSync(dir)) return;
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
        const [, date, nn] = file.match(/^(\d{4}-\d{2}-\d{2})-(\d+)/) ?? [];
        if (!date) continue;
        // Before agents existed, HR sessions logged in docs/log with an "hr" slug.
        const who = agent ?? (file.includes('-hr-') ? 'hr' : null);
        logEntries.push({ agent: who, date, nn: Number(nn), ...summarizeLogEntry(readFileSync(join(dir, file), 'utf8')) });
    }
};
readLogs(join(repo, 'docs/log'), null);
for (const a of agents) readLogs(join(teamDir, a, 'log'), a);

const row = (id, parent, s) => {
    if (s.startMs === null) return null;
    const { startMs, endMs, ...numbers } = s;
    const start = day(startMs);
    const end = day(endMs);
    return {
        id,
        parent,
        ...numbers,
        start,
        end,
        arc: start >= ARC_ADOPTED,
        commits: commits.filter((c) => c.agent === s.agent && c.ms >= startMs && c.ms <= endMs + 600000).length,
        logEntries: logEntries.filter((l) => l.agent === s.agent && l.date >= start && l.date <= end).length,
    };
};
// Subagent transcripts are single runs; only the founder's own conversations branch.
const read = (path, options) =>
    summarizeTranscript((options?.subagent ? parseJsonl : loadTranscript)(readFileSync(path, 'utf8')), options);

// A role agent started by another session is saved under that session, with its name in a meta file.
const subagentRows = (file) => {
    const dir = join(transcripts, file.replace('.jsonl', ''), 'subagents');
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
        .filter((f) => f.endsWith('.jsonl'))
        .map((f) => {
            const meta = JSON.parse(readFileSync(join(dir, f.replace('.jsonl', '.meta.json')), 'utf8'));
            // Helpers a session starts for itself (a page fetch, a search) are not agents of the team.
            if (!hasCharter(meta.agentType)) return null;
            const s = read(join(dir, f), { subagent: true });
            return row(f.slice(6, 14), file.slice(0, 8), { ...s, agent: meta.agentType });
        });
};

const sessions = readdirSync(transcripts)
    .filter((f) => f.endsWith('.jsonl'))
    .flatMap((file) => {
        const s = read(join(transcripts, file));
        // A session opened with Claude Code's own default agent is a general session.
        return [row(file.slice(0, 8), null, { ...s, agent: hasCharter(s.agent) ? s.agent : null }), ...subagentRows(file)];
    })
    .filter(Boolean)
    .sort((a, b) => (a.start + a.id).localeCompare(b.start + b.id))
    // A session continued under a new id carries a copy of its runs; each run is counted once.
    .filter((s, i, all) => all.findIndex((other) => other.id === s.id) === i);

writeFileSync(out, JSON.stringify({ sessions, logEntries }, null, 1) + '\n');
console.log(`${sessions.length} sessions, ${logEntries.length} log entries -> ${out}`);
