// Facts about the site itself, written for it (D-015), not read from the repo.
export const AUTHOR = {
    name: 'Alejandro Alonso R.',
    github: 'AlexCS3008',
    url: 'https://github.com/AlexCS3008',
};

export const MENU = [
    { href: '/', label: 'The story', short: 'Story' },
    { href: '/architecture', label: 'How it works', short: 'How it works' },
    { href: '/reviewer', label: 'The reviewer', short: 'Reviewer' },
    { href: '/evidence', label: 'Evidence', short: 'Evidence' },
    { href: '/history', label: 'Changes', short: 'Changes' },
] as const;

// Each ARC layer owns one colour, used wherever the layer appears (D-015). The values live in
// globals.css as --l<n> (shapes), --l<n>-ink (text) and --l<n>-tint (grounds).
export const LAYER_HEX: Record<number, { mid: string; ink: string }> = {
    0: { mid: '#5a82ad', ink: '#33618f' },
    1: { mid: '#3f9a91', ink: '#26716a' },
    2: { mid: '#86a046', ink: '#566e24' },
    3: { mid: '#d0a03a', ink: '#7f5f12' },
    4: { mid: '#d4705f', ink: '#a6443a' },
    5: { mid: '#9873a8', ink: '#71508a' },
};

export const layerVar = (layer: number | null, kind: '' | '-ink' | '-tint' = '') =>
    layer === null ? `var(--actor${kind})` : `var(--l${layer}${kind})`;

// The three custom properties a layer-coloured element reads: --mid, --ink and --tint.
export const layerStyle = (layer: number | null) =>
    ({
        '--mid': layerVar(layer),
        '--ink': layerVar(layer, '-ink'),
        '--tint': layerVar(layer, '-tint'),
    }) as React.CSSProperties;

// "Layer 3 · Memory", a heading in ARC's text, belongs to layer 3.
export function layerOfHeading(text: string): number | null {
    const m = text.match(/^Layer (\d) ·/);
    return m ? Number(m[1]) : null;
}
