// Writes the ink birds of the website (notebook look) to site/components/birds/ink/, one module per
// bird, so a page carries only the birds it shows: the strokes of birds.mjs, baked into path data by
// the brush engine in ink.mjs.
//   node scripts/site-birds/build.mjs           regenerate the modules
//   node scripts/site-birds/build.mjs --check   fail if a module is not what the sources give
// The output is laid out as the site's prettier settings would lay it out, so it passes their check.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { brush } from './ink.mjs';
import * as BIRDS from './birds.mjs';

const dir = new URL('../../site/components/birds/ink/', import.meta.url).pathname;

// A coloured ink is lighter than black at full strength, so pale tones are lifted a little.
const lift = (t) => +(t * (1 + 0.6 * (1 - t))).toFixed(2);

// One brush mark: its paths (fill opacity, path data), its centreline (s), the width that covers it
// when it is painted on along that line (w), and its length (l).
function stroke(m) {
    if (m.k === 'dot') {
        const d = `M${m.x - m.r} ${m.y}a${m.r} ${m.r} 0 1 0 ${2 * m.r} 0a${m.r} ${m.r} 0 1 0 ${-2 * m.r} 0z`;
        return { n: m.n, p: [[lift(m.t), d]] };
    }
    const tail = m.tag ? { tail: true } : {};
    if (m.k === 'bm') {
        const ss = m.list.map((sp, i) => brush({ seed: 11 + i, ...sp }));
        const w = Math.round(Math.max(...ss.map((x) => x.wmax)) * 1.6 + 4);
        const l = Math.round(Math.max(...ss.map((x) => x.len)));
        return { n: m.n, p: [[lift(m.t), ss.map((x) => x.d).join('')]], s: ss.map((x) => x.spine).join(''), w, l, ...tail };
    }
    const s = brush(m.s);
    const p = [[lift(m.t), s.d]];
    if (s.d3) p.push([lift(m.s.edge.amt ?? 0.5), s.d3]);
    if (s.d2) p.push([lift(Math.min(0.5, m.t * (m.s.hair.amt ?? 0.35))), s.d2]);
    const fringe = m.s.fringe ? m.s.fringe.len * 2.6 : 0;
    const fan = m.s.dry ? (m.s.dry.fan ?? 0.15) + (m.s.dry.drift ?? 0.4) : 0;
    return { n: m.n, p, s: s.spine, w: Math.round(s.wmax * (1.35 + fan) + 4 + fringe), l: Math.round(s.len), ...tail };
}

// The box around every point of the drawing's path data: [x0, y0, x1, y1].
function bounds(strokes) {
    const b = [Infinity, Infinity, -Infinity, -Infinity];
    for (const { p } of strokes) {
        for (const [, d] of p) {
            let x = 0, y = 0, cmd = '';
            const tok = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)/g);
            for (let i = 0; i < tok.length; ) {
                if (/[a-zA-Z]/.test(tok[i])) cmd = tok[i++];
                if (cmd === 'z') continue;
                if (cmd === 'M') [x, y, cmd] = [+tok[i++], +tok[i++], 'l'];
                else if (cmd === 'l') [x, y] = [x + +tok[i++], y + +tok[i++]];
                else if (cmd === 'a') [x, y, i] = [x + +tok[i + 5], y + +tok[i + 6], i + 7];
                b[0] = Math.min(b[0], x);
                b[1] = Math.min(b[1], y);
                b[2] = Math.max(b[2], x);
                b[3] = Math.max(b[3], y);
            }
        }
    }
    return [Math.floor(b[0]), Math.floor(b[1]), Math.ceil(b[2]), Math.ceil(b[3])];
}

const drawing = (marks, frame = {}) => {
    const strokes = marks.map(stroke);
    return { box: bounds(strokes), ...frame, strokes };
};
const perched = ({ feet, tail, strokes }) => drawing(strokes, { feet, tail });

// One module per bird, named for it, with the drawings that bird needs.
const MODULES = {
    quetzal: { QUETZAL: perched(BIRDS.quetzal) },
    'quetzal-flight': {
        QUETZAL_FLIGHT_BODY: drawing(BIRDS.quetzalFlightBody),
        QUETZAL_WING_UP: drawing(BIRDS.quetzalWings[0]),
        QUETZAL_WING_MID: drawing(BIRDS.quetzalWings[1]),
        QUETZAL_WING_DOWN: drawing(BIRDS.quetzalWings[2]),
        QUETZAL_TAIL_A: drawing(BIRDS.quetzalTails[0]),
        QUETZAL_TAIL_B: drawing(BIRDS.quetzalTails[1]),
        QUETZAL_TAIL_C: drawing(BIRDS.quetzalTails[2]),
    },
    kingfisher: { KINGFISHER: perched(BIRDS.kingfisher) },
    wren: { WREN: perched(BIRDS.wren) },
    swallow: { SWALLOW: perched(BIRDS.swallow) },
    heron: { HERON: perched(BIRDS.heron) },
    stork: { STORK: perched(BIRDS.stork) },
    owl: { OWL: perched(BIRDS.owl) },
};

// Prettier's layout for these literals (printWidth 110, four spaces, single quotes): a group stays on
// one line when it fits, and an array whose items are all arrays, or all objects, of two or more
// entries always breaks.
const WIDTH = 110;
const flat = (v) => {
    if (Array.isArray(v)) return `[${v.map(flat).join(', ')}]`;
    if (typeof v === 'object') return `{ ${Object.entries(v).map(([k, x]) => `${k}: ${flat(x)}`).join(', ')} }`;
    return typeof v === 'string' ? `'${v}'` : String(v);
};
const size = (v) => (Array.isArray(v) ? v.length : Object.keys(v).length);
const breaks = (v) => Array.isArray(v) && v.length > 1 && v.every((x) => typeof x === 'object' && Array.isArray(x) === Array.isArray(v[0]) && size(x) > 1);
function print(v, indent, column) {
    if (typeof v !== 'object') return flat(v);
    const one = flat(v);
    if (!breaks(v) && column + one.length + 1 <= WIDTH) return one;
    const pad = ' '.repeat(indent + 4);
    const items = Array.isArray(v)
        ? v.map((x) => pad + print(x, indent + 4, indent + 4))
        : Object.entries(v).map(([k, x]) => `${pad}${k}: ${print(x, indent + 4, indent + 6 + k.length)}`);
    const [open, close] = Array.isArray(v) ? ['[', ']'] : ['{', '}'];
    return `${open}\n${items.join(',\n')},\n${' '.repeat(indent)}${close}`;
}

const HEAD = `// Generated by scripts/site-birds/build.mjs from the strokes in scripts/site-birds/birds.mjs; do not
// edit by hand. To regenerate: node scripts/site-birds/build.mjs
`;
const files = {
    'types.ts': `${HEAD}// A drawing is its brush marks in painting order, the box around them, and for a perched bird the
// point under its feet and the point its tail swings from. A mark holds its paths (fill opacity, path
// data), its centreline (s), the width that covers it along that line (w) and its length (l).
export type Stroke = { n: string; p: [number, string][]; s?: string; w?: number; l?: number; tail?: true };
export type Drawing = {
    box: [number, number, number, number];
    feet?: [number, number];
    tail?: [number, number];
    strokes: Stroke[];
};
`,
};
for (const [file, drawings] of Object.entries(MODULES)) {
    let ts = `${HEAD}import type { Drawing } from './types';\n`;
    for (const [name, d] of Object.entries(drawings)) {
        const head = `export const ${name}: Drawing = `;
        ts += `\n${head}${print(d, 0, head.length)};\n`;
    }
    files[`${file}.ts`] = ts;
}

const stale = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.ts') && !(f in files)) : [];
if (process.argv.includes('--check')) {
    const wrong = Object.keys(files).filter((f) => !existsSync(dir + f) || readFileSync(dir + f, 'utf8') !== files[f]);
    for (const f of [...wrong, ...stale]) console.log(`FAIL site/components/birds/ink/${f} is stale; run: node scripts/site-birds/build.mjs`);
    if (wrong.length || stale.length) process.exit(1);
} else {
    mkdirSync(dir, { recursive: true });
    for (const [f, ts] of Object.entries(files)) writeFileSync(dir + f, ts);
    for (const f of stale) rmSync(dir + f);
    for (const [file, drawings] of Object.entries(MODULES)) {
        const bytes = Object.values(drawings).reduce(
            (a, d) => a + d.strokes.reduce((b, s) => b + s.p.reduce((c, [, x]) => c + x.length, 0) + (s.s?.length ?? 0), 0),
            0,
        );
        console.log(`${file.padEnd(16)} ${String(bytes).padStart(6)} bytes of path data`);
    }
}
