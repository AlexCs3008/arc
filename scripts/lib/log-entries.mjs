// Does a session log entry say what was not verified? (ARC principle 3; D-024.)
// A label line: optional list marker, then **Not verified** (any case), then text on the line
// or under it before the next label.
const LABEL = /^[\s>*-]*\*\*not verified[:*]/i;
const ANY_LABEL = /^[\s>*-]*\*\*[^*]+\*\*/;

// Entries dated before this were written before the check and are never edited.
export const SINCE = '2026-12-17';

export function problemsOf(text) {
    const lines = text.split('\n');
    const at = lines.findIndex((l) => LABEL.test(l));
    if (at < 0) return ['no "Not verified" line'];
    const same = lines[at].replace(/^[\s>*-]*\*\*not verified[:*]*\**:?/i, '').trim();
    if (same) return [];
    for (let i = at + 1; i < lines.length; i++) {
        if (ANY_LABEL.test(lines[i])) break;
        if (lines[i].trim()) return [];
    }
    return ['"Not verified" line is empty'];
}

// File names start with the date: 2026-12-17-01-slug.md.
export const isChecked = (name, since = SINCE) => name.endsWith('.md') && name.slice(0, 10) >= since;
