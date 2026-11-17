// What the reviewer's published text says about each of its scores and answers: the first sentence
// after "**key** -", quoted as written.
export function rubric(text: string): Record<string, string> {
    const flat = text.replace(/\s+/g, ' ');
    const out: Record<string, string> = {};
    for (const m of flat.matchAll(/\*\*(\w+)\*\* - ([^.?]*[.?])/g)) out[m[1]] ??= m[2];
    return out;
}
