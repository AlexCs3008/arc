// The id a heading gets on the site; the same rule as slug() in scripts/lib/site-content.mjs.
export function slug(heading: string): string {
    return heading
        .toLowerCase()
        .replace(/[^a-z0-9 _-]/g, '')
        .trim()
        .replace(/ /g, '-');
}
