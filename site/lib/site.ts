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
    { href: '/changes', label: 'Changes', short: 'Changes' },
    { href: '/ringostar', label: 'RingoStar', short: 'RingoStar' },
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

// What each layer is for, in words written for the site; ARC's own words are one click away.
export const LAYER_PURPOSE: Record<number, string> = {
    0: 'Checks that run on every change, so a mistake is caught before it is kept.',
    1: 'How we work: the rules every session follows.',
    2: 'What we build, and in what order.',
    3: 'What happened and what is true now, in short files a session reads first.',
    4: 'A team of agents, each owning one part of the project.',
    5: 'How every session starts, ends and hands work on.',
};

export const RINGOSTAR =
    'a Mac app the author is building to practise guitar: it listens through the microphone, recognises the chords played, and scores them for accuracy and timing, like a game';

// The tour's screen for a reader deciding whether to use ARC (W8): what it is, in the words of its
// own opening made plainer, and what it is not. The figure's labels are here too.
export const WHAT_ARC_IS = {
    title: 'What it is and is not',
    heading: 'A harness around the work, not a toolkit.',
    is: 'ARC is a harness for work with AI agents: a fixed way to build a project in checked steps, and to keep a record of what was built, what was decided and what is true now.',
    notTitle: 'What it is not',
    not: [
        {
            lead: 'A toolkit.',
            rest: 'It organizes and records the work; skills and tools for debugging, testing or reviewing are your own, used inside it.',
        },
        {
            lead: 'For vibe coding.',
            rest: 'It assumes a founder who sets where work stops, approves the rules and reads the record.',
        },
        {
            lead: 'Taken in parts.',
            rest: 'The checks, rules, plan, memory and rituals come as a set; the team of agents joins once there is enough work for it.',
        },
        {
            lead: 'Enforcement.',
            rest: "It is text that agents read; only what the project's own checks test is certain to hold.",
        },
        {
            lead: 'Free.',
            rest: 'Every session reads its files first and writes its record after. A project too small to need a record does not need ARC.',
        },
    ],
    readOpening: 'Read the opening of ARC',
    figure: {
        founder: 'the founder',
        sets: 'sets where work stops',
        reads: 'reads the record',
        step: 'a step',
        checked: 'each step checked before the next',
        tools: ['debugging', 'testing', 'reviewing'],
        yours: 'your own skills and tools, used inside',
        record: 'the record',
        holds: ['what was built', 'what was decided', 'what is true now'],
    },
};
