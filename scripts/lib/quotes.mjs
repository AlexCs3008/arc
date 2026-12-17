// Checks the quotes of a research report against the files they cite.
// An observed claim is a line that starts "- [O]", followed by one or more evidence lines:
//   > <path>:<line> | <the exact words, at most 30>
// The path is relative to the snapshot root. A quote passes when its words stand in the file
// within a few lines of the cited line; spaces and line breaks are not compared.
import { existsSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';

export const MAX_WORDS = 30;
const BEFORE = 3;
const AFTER = 8;
const EVIDENCE = /^\s*>\s*(\S+):(\d+)\s*\|\s*(.+)$/;
const squash = (s) => s.replace(/\s+/g, ' ').trim();

export function parseReport(text) {
    const claims = [];
    const problems = [];
    let open = null;
    text.split('\n').forEach((line, i) => {
        const at = i + 1;
        if (/^\s*- \[O\]/.test(line)) {
            open = { at, quotes: [] };
            claims.push(open);
            return;
        }
        const m = line.match(EVIDENCE);
        if (m) {
            const quote = { at, path: m[1], line: Number(m[2]), text: squash(m[3]) };
            if (open) open.quotes.push(quote);
            else problems.push({ at, problem: 'evidence line with no [O] claim above it' });
            return;
        }
        if (/^\s*>/.test(line)) problems.push({ at, problem: 'evidence line not in the form "> path:line | quote"' });
        else if (/^\s*(- |#|$)/.test(line)) open = null;
    });
    for (const c of claims) if (!c.quotes.length) problems.push({ at: c.at, problem: '[O] claim with no evidence line' });
    return { claims, problems };
}

export function checkQuote(quote, root) {
    const words = quote.text.split(' ').length;
    if (words > MAX_WORDS) return `quote has ${words} words; the limit is ${MAX_WORDS}`;
    const base = resolve(root);
    const file = resolve(base, quote.path);
    if (!file.startsWith(base + sep)) return `${quote.path} is outside the snapshot`;
    if (!existsSync(file)) return `${quote.path} is not in the snapshot`;
    const lines = readFileSync(file, 'utf8').split('\n');
    const near = squash(lines.slice(Math.max(0, quote.line - 1 - BEFORE), quote.line + AFTER).join(' '));
    if (near.includes(quote.text)) return null;
    for (let i = 0; i < lines.length; i++) {
        if (squash(lines.slice(i, i + AFTER).join(' ')).startsWith(quote.text.slice(0, 40)) && squash(lines.slice(i, i + AFTER + 4).join(' ')).includes(quote.text)) {
            return `quote is at ${quote.path}:${i + 1}, not at line ${quote.line}`;
        }
    }
    if (squash(lines.join(' ')).includes(quote.text)) return `quote is in ${quote.path}, but not at line ${quote.line}`;
    return `quote is not in ${quote.path}`;
}

export function checkReport(text, root) {
    const { claims, problems } = parseReport(text);
    const quotes = claims.flatMap((c) => c.quotes);
    for (const q of quotes) {
        const problem = checkQuote(q, root);
        if (problem) problems.push({ at: q.at, problem });
    }
    problems.sort((a, b) => a.at - b.at);
    return { claims: claims.length, quotes: quotes.length, problems };
}
