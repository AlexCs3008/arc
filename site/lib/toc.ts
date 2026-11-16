import { slug } from './slug.ts';

// The level-two headings of a markdown text, outside fenced code blocks: the contents list of a window.
export function headings(md: string): { id: string; text: string }[] {
    const out: { id: string; text: string }[] = [];
    let fenced = false;
    for (const line of md.split('\n')) {
        if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
        else if (!fenced && line.startsWith('## ')) {
            const text = line
                .slice(3)
                .replace(/`|\*\*/g, '')
                .trim();
            out.push({ id: slug(text), text });
        }
    }
    return out;
}
