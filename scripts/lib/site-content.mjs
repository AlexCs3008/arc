// Turns the allowlisted files into the website's content files (D-012, D-014).
// Only files matched by site/allowlist.json are opened; everything else in the repo is unseen.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, normalize } from 'node:path';
import { createHash } from 'node:crypto';

export const ALLOWLIST = 'site/allowlist.json';

// A pattern is a literal folder and a file name with at most one '*'.
export function matches(pattern, path) {
    const [dir, file] = [dirname(pattern), pattern.slice(dirname(pattern).length + 1)];
    if (dirname(path) !== dir) return false;
    const name = path.slice(dir.length + 1);
    const star = file.indexOf('*');
    if (star < 0) return name === file;
    const [pre, post] = [file.slice(0, star), file.slice(star + 1)];
    return name.length >= pre.length + post.length && name.startsWith(pre) && name.endsWith(post);
}

// Lists the allowlisted files, reading only the folders the patterns name.
export function listAllowed(root, allowlist) {
    const files = new Set();
    for (const { pattern } of allowlist.paths) {
        const dir = dirname(pattern);
        if (!existsSync(join(root, dir))) continue;
        for (const name of readdirSync(join(root, dir))) {
            const path = `${dir}/${name}`;
            if (matches(pattern, path)) files.add(path);
        }
    }
    return [...files].sort();
}

export function makeReader(root, allowlist) {
    const allowed = new Set(listAllowed(root, allowlist));
    const opened = [];
    const read = (path) => {
        if (!allowed.has(path)) throw new Error(`${path} is not on the allowlist`);
        opened.push(path);
        return readFileSync(join(root, path), 'utf8');
    };
    return { allowed, opened, read };
}

// Line diff (longest common subsequence), returned as hunks with `context` lines around changes.
export function diffLines(a, b, context = 3) {
    const x = a.split('\n');
    const y = b.split('\n');
    const n = x.length;
    const m = y.length;
    const lcs = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {
            lcs[i][j] = x[i] === y[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
        }
    }
    const ops = [];
    let i = 0;
    let j = 0;
    while (i < n || j < m) {
        if (i < n && j < m && x[i] === y[j]) ops.push({ op: ' ', text: x[i++], a: i, b: ++j });
        else if (i < n && (j === m || lcs[i + 1][j] >= lcs[i][j + 1])) ops.push({ op: '-', text: x[i++], a: i, b: j });
        else ops.push({ op: '+', text: y[j++], a: i, b: j });
    }
    const keep = ops.map(() => false);
    ops.forEach((o, k) => {
        if (o.op === ' ') return;
        for (let c = Math.max(0, k - context); c <= Math.min(ops.length - 1, k + context); c++) keep[c] = true;
    });
    const hunks = [];
    let current = null;
    ops.forEach((o, k) => {
        if (!keep[k]) {
            current = null;
            return;
        }
        if (!current) {
            current = { fromLine: o.a, toLine: o.b, lines: [] };
            hunks.push(current);
        }
        current.lines.push({ op: o.op, text: o.text });
    });
    const added = ops.filter((o) => o.op === '+').length;
    const removed = ops.filter((o) => o.op === '-').length;
    return { added, removed, hunks };
}

// "## v0.3 · 2026-11-16 · Title" entries of a changelog.
export function parseChangelog(text) {
    const entries = [];
    for (const block of text.split(/^## /m).slice(1)) {
        const [head, ...body] = block.split('\n');
        const m = head.match(/^v(\d+\.\d+) · (\d{4}-\d{2}-\d{2}) · (.+)$/);
        if (!m) throw new Error(`changelog heading not understood: ${head}`);
        const notes = body.join('\n').trim();
        // Only the "- Proposals:" item says what made the version; other lines may name a
        // proposal for another reason (v0.4 says P-007 was kept, without a change of text).
        const made = notes.match(/^- Proposals:[^\n]*(?:\n(?!- |\n)[^\n]*)*/m)?.[0] ?? '';
        entries.push({ version: m[1], date: m[2], title: m[3], notes, proposals: [...new Set(made.match(/P-\d{3}/g) ?? [])] });
    }
    return entries;
}

// A proposal: "# P-001 · date · title" then "- **Label:** text" fields, continued by indented lines.
export function parseProposal(text) {
    const lines = text.split('\n');
    const m = lines[0].match(/^# (P-\d{3}) · (\d{4}-\d{2}-\d{2}) · (.+)$/);
    if (!m) throw new Error(`proposal heading not understood: ${lines[0]}`);
    // A field starts with "- **Label:**" at the start of a line; the label itself may wrap.
    const fields = [];
    for (const chunk of lines.slice(1).join('\n').split(/^- \*\*/m).slice(1)) {
        const end = chunk.indexOf(':**');
        if (end < 0) throw new Error(`proposal ${m[1]}: a field has no ":**" after its label`);
        const body = chunk.slice(end + 3).split('\n');
        fields.push({
            label: chunk.slice(0, end).replace(/\s*\n\s*/g, ' '),
            text: body.map((l, i) => (i === 0 ? l : l.replace(/^ {2}/, ''))).join('\n'),
        });
    }
    for (const f of fields) f.text = f.text.trim();
    const status = fields.find((f) => f.label === 'Status')?.text ?? '';
    const applied = status.match(/applied in (reviewer )?v(\d+\.\d+)/);
    return {
        id: m[1],
        date: m[2],
        title: m[3],
        status: status.split(' ')[0],
        statusText: status,
        appliedIn: applied ? { product: applied[1] ? 'reviewer' : 'arc', version: applied[2] } : null,
        fields: fields.filter((f) => f.label !== 'Status'),
    };
}

// "| 0 | Foundation | what | when |" rows under "## The layers".
export function parseLayers(text) {
    const section = text.split(/^## /m).find((s) => s.startsWith('The layers'));
    if (!section) return [];
    return section
        .split('\n')
        .map((l) => l.match(/^\| (\d) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/))
        .filter(Boolean)
        .map((r) => ({ layer: Number(r[1]), name: r[2].trim(), what: r[3].trim(), when: r[4].trim() }));
}

// A rule applies to every file its `file` pattern matches; a rule that matches nothing fails.
// The paragraphs between the title and the first section or rule.
export function parseIntro(text) {
    const head = text.split(/^(?:---|## )/m)[0];
    return head
        .split(/\n\s*\n/)
        .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
        .filter((p) => p && !p.startsWith('#'));
}

// Headings outside fenced code, each with its body up to the next heading of the same or a higher level.
export function sections(text) {
    const lines = text.split('\n');
    const heads = [];
    let fenced = false;
    lines.forEach((line, i) => {
        if (/^```/.test(line)) fenced = !fenced;
        const m = !fenced && line.match(/^(#{1,6}) (.+)$/);
        if (m) heads.push({ heading: m[2].trim(), level: m[1].length, line: i });
    });
    return heads.map((h, k) => {
        const next = heads.slice(k + 1).find((n) => n.level <= h.level);
        return { heading: h.heading, level: h.level, body: lines.slice(h.line + 1, next ? next.line : lines.length).join('\n') };
    });
}

// The id a heading gets on the site (the same rule as site/lib/slug.ts).
export function slug(heading) {
    return heading
        .toLowerCase()
        .replace(/[^a-z0-9 _-]/g, '')
        .trim()
        .replace(/ /g, '-');
}

const squash = (t) => t.replace(/\s+/g, ' ').trim();

// Checks the hand-written architecture model against the text of the version it describes.
export function buildArchitecture(model, version) {
    const all = sections(version.text);
    const where = (what, heading, quote) => {
        const found = all.filter((s) => s.heading === heading);
        if (found.length !== 1) throw new Error(`architecture: ${what} names section "${heading}", found ${found.length} in v${version.version}`);
        if (!squash(found[0].body).includes(squash(quote))) throw new Error(`architecture: ${what} quote is not in section "${heading}" of v${version.version}`);
        return slug(heading);
    };
    const ids = new Set();
    for (const n of model.nodes) {
        if (ids.has(n.id)) throw new Error(`architecture: node ${n.id} appears twice`);
        ids.add(n.id);
        if (n.layer !== null && !version.layers.some((l) => l.layer === n.layer)) throw new Error(`architecture: node ${n.id} is on layer ${n.layer}, which does not exist`);
    }
    const links = model.links.map((l) => {
        for (const end of [l.from, l.to]) if (!ids.has(end)) throw new Error(`architecture: link ${l.from}>${l.to} names an unknown node ${end}`);
        return { id: `${l.from}>${l.to}`, ...l };
    });
    const linkIds = new Set(links.map((l) => l.id));
    if (linkIds.size !== links.length) throw new Error('architecture: a link appears twice');
    return {
        version: model.version,
        layers: version.layers.map(({ layer, name }) => ({ layer, name })),
        nodes: model.nodes.map((n) => ({ ...n, sectionSlug: where(`node ${n.id}`, n.section, n.quote) })),
        links,
        rituals: model.rituals.map((r) => {
            for (const step of r.steps) if (!linkIds.has(step.link)) throw new Error(`architecture: ritual ${r.id} names an unknown link ${step.link}`);
            return { ...r, sectionSlug: where(`ritual ${r.id}`, r.section, r.quote) };
        }),
    };
}

export function redact(path, text, rules) {
    const applied = [];
    for (const rule of rules.filter((r) => matches(r.file, path))) {
        if (!text.includes(rule.text)) continue;
        text = text.split(rule.text).join(`[removed: ${rule.reason}]`);
        applied.push({ file: path, reason: rule.reason, rule: rules.indexOf(rule) });
    }
    return { text, applied };
}

// Markdown links to allowlisted files become site links; links to anything else become plain text.
export function publicLinks(md, fromPath, routeOf) {
    return md.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, text, target) => {
        if (/^https?:\/\//.test(target)) return whole;
        const route = routeOf(normalize(join(dirname(fromPath), target.split('#')[0])));
        return route ? `[${text}](${route})` : text;
    });
}

const versionOf = (path) => path.match(/v(\d+\.\d+)\.md$/)[1];
const byVersion = (a, b) => {
    const [x, y] = [a.version.split('.').map(Number), b.version.split('.').map(Number)];
    return x[0] - y[0] || x[1] - y[1];
};

const SESSION_FIELDS = ['id', 'parent', 'agent', 'start', 'end', 'arc', 'activeMinutes', 'founderPrompts', 'toolCalls', 'toolErrors', 'compactions', 'costUsd', 'filesChanged', 'commits'];

export function generate(root) {
    const allowlist = JSON.parse(readFileSync(join(root, ALLOWLIST), 'utf8'));
    const { allowed, opened, read } = makeReader(root, allowlist);
    const redactions = [];
    const readPublic = (path) => {
        const { text, applied } = redact(path, read(path), allowlist.redactions);
        redactions.push(...applied);
        return text;
    };

    const products = {
        arc: { versions: 'arc/versions/', changelog: 'arc/CHANGELOG.md', current: null },
        reviewer: { versions: 'arc/reviewer/versions/', changelog: 'arc/reviewer/CHANGELOG.md', current: 'arc/reviewer/PROMPT.md' },
    };

    // Routes for every public file, so links between them survive.
    const routes = new Map();
    for (const path of allowed) {
        const p = path.match(/^arc\/proposals\/(P-\d{3})-/);
        if (p) routes.set(path, `/proposals/${p[1]}`);
        if (/^arc\/versions\/v.*\.md$/.test(path)) routes.set(path, `/arc/${versionOf(path)}`);
        if (/^arc\/reviewer\/versions\/v.*\.md$/.test(path)) routes.set(path, `/reviewer/${versionOf(path)}`);
        if (path.endsWith('CHANGELOG.md')) routes.set(path, '/history');
    }

    const versions = [];
    for (const [product, src] of Object.entries(products)) {
        const files = [...allowed].filter((p) => p.startsWith(src.versions) && p.endsWith('.md'));
        const texts = files.map((path) => ({ path, version: versionOf(path), text: readPublic(path) }));
        if (src.current && allowed.has(src.current)) {
            const text = readPublic(src.current);
            const version = text.split('\n')[0].match(/v(\d+\.\d+)/)[1];
            routes.set(src.current, `/${product}/${version}`);
            texts.push({ path: src.current, version, text });
        }
        texts.sort(byVersion);
        const changelog = allowed.has(src.changelog) ? parseChangelog(readPublic(src.changelog)) : [];
        texts.forEach((t, k) => {
            const entry = changelog.find((e) => e.version === t.version);
            versions.push({
                product,
                version: t.version,
                date: entry?.date ?? null,
                title: entry?.title ?? null,
                notes: entry ? publicLinks(entry.notes, src.changelog, (p) => routes.get(p)) : null,
                proposals: entry?.proposals ?? [],
                current: k === texts.length - 1,
                layers: product === 'arc' ? parseLayers(t.text) : [],
                intro: parseIntro(t.text),
                text: publicLinks(t.text, t.path, (p) => routes.get(p)),
                diff: k > 0 ? diffLines(texts[k - 1].text, t.text) : null,
            });
        });
    }

    const proposals = [...allowed]
        .filter((p) => /^arc\/proposals\/P-\d{3}-.*\.md$/.test(p))
        .map((path) => {
            const p = parseProposal(readPublic(path));
            for (const f of p.fields) f.text = publicLinks(f.text, path, (x) => routes.get(x));
            return p;
        });

    const evidence = { projects: [] };
    for (const path of [...allowed].filter((p) => /^evals\/[^/]+\/sessions\.json$/.test(p))) {
        const project = path.split('/')[1];
        const data = JSON.parse(read(path));
        const reviewsPath = `evals/${project}/reviews.json`;
        const reviews = allowed.has(reviewsPath) ? JSON.parse(read(reviewsPath)).reviews : [];
        const sessions = data.sessions.map((s) => Object.fromEntries(SESSION_FIELDS.map((f) => [f, s[f] ?? null])));
        const teamPath = `evals/${project}/team.json`;
        const teamData = allowed.has(teamPath) ? JSON.parse(read(teamPath)) : null;
        const sumOf = (rows, field) => rows.reduce((n, r) => n + r[field], 0);
        const team = teamData && {
            handoffs: sumOf(teamData.inboxes, 'lines'),
            handoffsBetweenAgents: sumOf(teamData.inboxes, 'fromAgents'),
            decisions: teamData.counts[0].decisions,
            founderChecks: teamData.counts[0].founderBoxes,
        };
        evidence.projects.push({
            project,
            sessions,
            logEntries: data.logEntries.length,
            team,
            reviews,
            totals: {
                conversations: sessions.length,
                beforeArc: sessions.filter((s) => !s.arc).length,
                afterArc: sessions.filter((s) => s.arc).length,
                agentRuns: sessions.filter((s) => s.parent).length,
                reviews: reviews.length,
                reviewCostUsd: Math.round(reviews.reduce((t, r) => t + r.costUsd, 0) * 100) / 100,
            },
        });
    }

    allowlist.redactions.forEach((rule, k) => {
        if (!redactions.some((r) => r.rule === k)) throw new Error(`redaction rule no longer matches any file: ${rule.file}, ${rule.reason}`);
    });
    for (const r of redactions) delete r.rule;

    // The architecture model is the site's own file, checked against an allowlisted version.
    const modelPath = join(root, 'site/model/architecture.json');
    let architecture = null;
    if (existsSync(modelPath)) {
        const model = JSON.parse(readFileSync(modelPath, 'utf8'));
        const version = versions.find((v) => v.product === 'arc' && v.version === model.version);
        if (!version) throw new Error(`architecture: ARC v${model.version} is not published`);
        architecture = buildArchitecture(model, version);
    }

    const hash = (path) => createHash('sha256').update(readFileSync(join(root, path))).digest('hex').slice(0, 12);
    const meta = {
        about: 'Generated by scripts/site-content.mjs from the files on the allowlist (D-012). Do not edit.',
        allowlist: allowlist.paths.map(({ pattern, decision }) => ({ pattern, decision })),
        sources: [...new Set(opened)].sort().map((path) => ({ path, sha256: hash(path) })),
        redactions,
    };
    const files = { 'meta.json': meta, 'versions.json': { versions }, 'proposals.json': { proposals }, 'evidence.json': evidence };
    if (architecture) files['architecture.json'] = architecture;
    return { files, opened, allowlist };
}

// Strings in the generated content that must never be public. Returns a list of problems.
export function leaks(files, { deny = [], privateLines = new Set() } = {}) {
    const problems = [];
    const checks = [
        [/\/(Users|home)\/[^/\s]+/, 'a home path'],
        [/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+\.[A-Za-z0-9.-]*[A-Za-z]{2,}/, 'an e-mail address'],
    ];
    for (const [name, data] of Object.entries(files)) {
        const text = JSON.stringify(data, null, 1);
        for (const [re, what] of checks) {
            const m = text.match(re);
            if (m) problems.push(`${name}: ${what} (${m[0]})`);
        }
        for (const word of deny) if (text.includes(word)) problems.push(`${name}: a private name from the deny list`);
        const strings = [];
        JSON.stringify(data, (k, v) => (typeof v === 'string' && strings.push(v), v));
        for (const s of strings) {
            for (const line of s.split('\n')) {
                if (privateLines.has(line.trim())) {
                    problems.push(`${name}: a line from evals/local/`);
                    break;
                }
            }
        }
    }
    return problems;
}

// Long lines of every file under evals/local/, to make sure none of them reaches the site.
export function privateLinesOf(root) {
    const lines = new Set();
    const dir = join(root, 'evals/local');
    if (!existsSync(dir)) return lines;
    const walk = (d) => {
        for (const e of readdirSync(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) walk(p);
            else for (const l of readFileSync(p, 'utf8').split('\n')) if (l.trim().length >= 60) lines.add(l.trim());
        }
    };
    walk(dir);
    return lines;
}
