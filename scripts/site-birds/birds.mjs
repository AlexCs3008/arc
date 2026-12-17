// The ink birds of the website (notebook look), as brush strokes in painting order.
// Pure ink and true dry brush: every broad stroke shows its bristles, no stroke is a flat pale fill.
// Coordinates are each drawing's own frame; feet is the point that stands on the perch and tail the
// point the tail swings from. tag: 'tail' marks the strokes that move as the tail.
// Baked by build.mjs; to regenerate the site's drawings: node scripts/site-birds/build.mjs

const B = (n, t, pts, w, o = {}) => ({ k: 'b', n, t, tag: o.tag, s: { pts, w, seed: o.seed ?? hash(n), ...o } });
const BM = (n, t, list, tag) => ({ k: 'bm', n, t, tag, list });
const DOT = (n, x, y, r, t = 0.95) => ({ k: 'dot', n, x, y, r, t });
function hash(s) {
    let h = 7;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h;
}

// a broad press whose hairs part almost at once: texture all through, ends at different lengths
const DRYB = (o = {}) => ({ from: 0.12, k: 9, keep: 0.45, gap: 0.5, fan: 0.08, thin: 0.62, drift: 0.14, ...o });
const FINGERS = { from: 0.5, k: 4, keep: 0.15, fan: 0.45, thin: 1.0, gap: 0, drift: 0.25 };

// ---------------------------------------------------------------- quetzal, perched (facing left)
export const quetzal = {
    feet: [101, 156],
    tail: [133, 135],
    strokes: [
        B('head', 0.8, [[69, 44], [78, 38], [91, 38], [103, 41]], [18, 34, 38, 30], { cap: [true, true], hair: { k: 4, amt: 0.5 }, dry: DRYB({ from: 0.45, keep: 0.55, k: 8 }) }),
        B('crest', 0.82, [[104, 28], [93, 21], [80, 21], [70, 28], [63, 38], [59, 46]], [1.4, 2.8, 3.4, 3, 2.2, 1], { fringe: { n: 22, len: 5.2, side: 1, tilt: 1.0, from: 0.04, to: 0.98, base: 1.0 } }),
        B('bill', 0.88, [[66, 52], [59, 55], [52, 58]], [6, 4, 0.6]),
        DOT('eye', 86, 40, 2.3),
        // the breast narrows as the brush lifts, its hairs ending at different lengths
        B('breast', 0.74, [[88, 60], [81, 78], [80, 98], [85, 114]], [30, 38, 28, 7], { cap: [true, false], dry: DRYB({ from: 0.14, k: 10, keep: 0.3, drift: 0.3, fan: 0.12 }) }),
        B('back', 0.64, [[112, 56], [128, 92], [140, 140]], [24, 30, 12], { cap: [true, true], dry: DRYB({ from: 0.1, keep: 0.6 }) }),
        B('coverts', 0.86, [[106, 62], [104, 86], [107, 110], [113, 134]], [12, 20, 23, 24], { edge: { side: 1, frac: 0.35, amt: 0.4 }, dry: FINGERS, hair: { k: 4, amt: 0.5 } }),
        B('wing tip', 0.92, [[126, 100], [135, 128], [142, 160]], [6, 10, 2], { dry: { from: 0.55, k: 4, keep: 0.6, gap: 0.3 } }),
        B('belly', 0.55, [[72, 104], [69, 122], [77, 141], [98, 157]], [4, 5, 3.5, 1], { dry: { from: 0.4, k: 3, gap: 0.5 } }),
        B('feet', 0.9, [[96, 151], [101, 157], [108, 155]], [3.6, 3.2, 1]),
        B('streamer, near', 0.92, [[130, 134], [129, 184], [134, 236], [146, 284], [152, 326], [146, 366], [131, 398]], [3.5, 6.5, 8, 7.5, 6, 3.5, 0.3], { tag: 'tail', dry: { from: 0.45, k: 4, gap: 0.35, keep: 0.6, fan: 0, drift: 0.08 }, jit: [0.1, 0.1] }),
        B('streamer, far', 0.8, [[136, 136], [141, 186], [148, 236], [160, 282], [168, 322], [172, 358], [188, 388]], [3, 6, 7.5, 7, 5.5, 3, 0.3], { tag: 'tail', dry: { from: 0.5, k: 4, gap: 0.35, keep: 0.6, fan: 0, drift: 0.08 } }),
    ],
};

// ---------------------------------------------------------------- quetzal, in flight (flying left)
// A flipbook in one frame: one body, three wing frames, three ripples of the tail.
export const quetzalFlightBody = [
    B('body', 0.72, [[20, 57], [30, 53], [42, 55], [58, 59], [76, 63], [96, 66]], [1.5, 15, 13, 20, 14, 3], { cap: [false, false], hair: { k: 3, amt: 0.45 }, fringe: { n: 9, len: 3.4, side: -1, tilt: 0.8, from: 0.08, to: 0.3, base: 1.1 }, dry: DRYB({ from: 0.55, keep: 0.7, k: 7 }) }),
];
const WING = {
    up: [[58, 58], [62, 44], [72, 30], [88, 17], [106, 8]],
    mid: [[58, 58], [66, 50], [80, 43], [98, 38], [120, 36]],
    down: [[58, 60], [64, 70], [74, 82], [88, 92], [106, 98]],
};
export const quetzalWings = ['up', 'mid', 'down'].map((k) => [
    B('wing', 0.88, WING[k], [6, 16, 21, 19, 15], { seed: 41, cap: [true, false], dry: { from: 0.58, k: 5, keep: 0.2, fan: 0.55, thin: 1.0, gap: 0, drift: 0.3 }, hair: { k: 3, amt: 0.4 } }),
]);
// a wave that travels down the streamers and grows toward their tips
const ripple = (x0, y0, len, slope, amp, phase, lag) => {
    const pts = [];
    for (let i = 0; i <= 7; i++) {
        const u = i / 7, x = x0 + len * u;
        pts.push([x, y0 + slope * len * u + amp * u * Math.sin(u * 2 * Math.PI * 1.3 - phase - lag)]);
    }
    return pts;
};
export const quetzalTails = [0, 1, 2].map((f) => {
    const ph = (f * 2 * Math.PI) / 3;
    return [
        B('streamer, near', 0.92, ripple(92, 65, 208, 0.02, 7, ph, 0), [5, 6, 5.5, 4.5, 3.4, 2.2, 1.2, 0.3], { seed: 51, dry: { from: 0.55, k: 4, keep: 0.6, gap: 0.3, fan: 0, drift: 0.06 } }),
        B('streamer, far', 0.72, ripple(94, 67, 202, 0.15, 7, ph, 0.9), [4.5, 5.5, 5, 4, 3, 2, 1, 0.3], { seed: 52, dry: { from: 0.6, k: 4, keep: 0.6, gap: 0.3, fan: 0, drift: 0.06 } }),
    ];
});

// ---------------------------------------------------------------- kingfisher (facing left)
export const kingfisher = {
    feet: [88, 122],
    tail: [107, 106],
    strokes: [
        B('crown', 0.78, [[93, 54], [83, 49], [70, 52]], [18, 23, 14], { cap: [true, true], hair: { k: 3, amt: 0.5 }, dry: DRYB({ from: 0.5, keep: 0.7, k: 7 }) }),
        B('bill', 0.92, [[68, 55], [50, 58], [28, 62]], [7, 5, 0.5]),
        B('cheek stripe', 0.88, [[70, 60], [79, 62], [87, 63]], [4, 6, 1.5]),
        DOT('eye', 78, 54, 1.9),
        B('back and wing', 0.78, [[99, 68], [105, 88], [108, 112]], [18, 24, 11], { edge: { side: -1, frac: 0.4, amt: 0.35 }, dry: DRYB({ from: 0.2, keep: 0.6 }) }),
        B('breast', 0.58, [[76, 68], [75, 88], [84, 106], [96, 115]], [2.5, 5.5, 4.5, 1.2], { dry: { from: 0.45, k: 3, gap: 0.5 } }),
        B('breast, dry touch', 0.42, [[83, 78], [87, 96], [93, 110]], [12, 14, 6], { cap: [true, false], dry: { from: 0.05, k: 7, keep: 0.6, gap: 0.6, thin: 0.55, drift: 0.05 } }),
        B('tail', 0.9, [[106, 106], [110, 122], [112, 136]], [8, 7, 2], { tag: 'tail' }),
        BM('feet', 0.85, [{ pts: [[86, 114], [90, 122]], w: [3, 2] }, { pts: [[92, 115], [96, 122]], w: [2.6, 1.6] }]),
    ],
};

// ---------------------------------------------------------------- wren (facing left)
// Round as a ball, tail cocked.
export const wren = {
    feet: [88, 122],
    tail: [105, 88],
    strokes: [
        // the body is the brush laid on its side and rolled once: hairs all through, no flat fill
        B('body', 0.74, [[106, 96], [92, 95], [78, 92]], [28, 38, 24], { cap: [true, true], dry: DRYB({ from: 0.04, k: 12, keep: 0.55, gap: 0.6, fan: 0.04, thin: 0.5, drift: 0.05 }) }),
        B('head', 0.78, [[88, 78], [74, 78]], [19, 15], { cap: [true, true], dry: DRYB({ from: 0.3, k: 7, keep: 0.7 }) }),
        B('crown', 0.88, [[90, 68], [78, 68], [66, 74]], [4, 5, 2]),
        B('bill', 0.9, [[66, 79], [59, 81], [52, 84]], [3, 2, 0.4]),
        DOT('eye', 73, 78, 1.8),
        B('belly line', 0.6, [[72, 88], [76, 102], [88, 110], [100, 108]], [2.5, 3.5, 2.5, 0.8], { dry: { from: 0.5, k: 3, gap: 0.5 } }),
        B('tail', 0.9, [[104, 86], [110, 68], [114, 52]], [9, 8, 3], { tag: 'tail', dry: { from: 0.55, k: 4, keep: 0.5, fan: 0.25 } }),
        B('wing bars', 0.7, [[90, 90], [102, 96], [110, 100]], [8, 7, 3], { dry: { from: 0.05, k: 5, keep: 0.6, gap: 0.7, thin: 0.6 } }),
        BM('legs', 0.88, [{ pts: [[84, 110], [82, 122]], w: [2, 1.6] }, { pts: [[92, 110], [93, 122]], w: [2, 1.6] }]),
    ],
};

// ---------------------------------------------------------------- barn swallow (facing left)
// Long wings, forked tail.
export const swallow = {
    feet: [86, 120],
    tail: [109, 105],
    strokes: [
        B('cap and back', 0.9, [[64, 66], [78, 58], [96, 63], [110, 78]], [12, 16, 16, 10], { cap: [true, true], hair: { k: 3, amt: 0.4 }, dry: DRYB({ from: 0.55, keep: 0.75, k: 7 }) }),
        B('throat', 0.7, [[64, 72], [70, 80]], [10, 7], { cap: [true, true], dry: DRYB({ from: 0.1, k: 5, keep: 0.6 }) }),
        B('bill', 0.9, [[60, 67], [53, 69]], [3, 0.8]),
        DOT('eye', 70, 63, 1.8),
        B('belly', 0.5, [[70, 76], [74, 94], [92, 108], [112, 110]], [2.5, 3.5, 3, 1], { dry: { from: 0.6, k: 3, gap: 0.5 } }),
        B('wing', 0.92, [[94, 70], [120, 90], [146, 108], [162, 118]], [10, 13, 8, 0.5], { dry: { from: 0.6, k: 3, keep: 0.7 } }),
        BM('tail fork', 0.88, [{ pts: [[110, 104], [136, 122], [158, 134]], w: [4, 2.4, 0.3] }, { pts: [[108, 106], [128, 128], [140, 146]], w: [3.6, 2.2, 0.3] }], 'tail'),
        BM('feet', 0.85, [{ pts: [[86, 110], [88, 120]], w: [2.4, 1.6] }]),
    ],
};

// ---------------------------------------------------------------- grey heron (facing left)
// Standing on one leg, neck drawn in: the manager, who watches the whole pond and hands out work.
export const heron = {
    feet: [112, 232],
    tail: [62, 40],
    strokes: [
        B('bill', 0.88, [[57, 46], [42, 48], [28, 50], [14, 52]], [6.5, 5, 3.4, 0.4]),
        B('crown', 0.9, [[70, 39], [62, 37], [55, 41]], [3, 6, 2.5]),
        DOT('eye', 59, 44, 1.7),
        // the plume, which lifts and settles last
        B('plume', 0.86, [[64, 40], [80, 40], [96, 43], [112, 50]], [4.5, 3.2, 1.6, 0.3], { tag: 'tail', dry: { from: 0.45, k: 3, keep: 0.6, gap: 0.2, fan: 0.6, thin: 0.9, drift: 0.2 } }),
        B('back of neck', 0.55, [[66, 46], [74, 62], [68, 80], [70, 96], [86, 108]], [1.4, 3.6, 2.2, 3.4, 1.2], { dry: { from: 0.4, k: 3, gap: 0.5, keep: 0.6, drift: 0.1 } }),
        B('neck stripe', 0.82, [[58, 54], [63, 68], [56, 86], [60, 102], [72, 112]], [1.5, 3.2, 3.6, 3, 1.5], { dry: { from: 0.15, k: 3, gap: 0.7, keep: 0.55, drift: 0.1 } }),
        // the back and folded wing: the side of the brush, darker along the top, running dry at once
        B('back and wing', 0.64, [[84, 112], [116, 124], [152, 145]], [22, 30, 12], { cap: [true, true], edge: { side: -1, frac: 0.3, amt: 0.45 }, dry: DRYB({ from: 0.06, k: 11, keep: 0.5, gap: 0.55, fan: 0.06, drift: 0.12 }) }),
        B('wing tip', 0.92, [[126, 127], [148, 142], [168, 157]], [8, 13, 2], { dry: FINGERS }),
        B('breast plumes', 0.5, [[73, 112], [76, 128], [76, 146]], [7, 8, 1.5], { dry: { from: 0.1, k: 5, keep: 0.4, fan: 0.4, gap: 0.3, drift: 0.3 } }),
        B('leg', 0.86, [[112, 146], [110, 190], [112, 230]], [3.4, 2.6, 2.4], { dry: { from: 0.3, k: 2, keep: 0.9, gap: 0.6, fan: 0, thin: 0.9, drift: 0.04 } }),
        BM('toes', 0.84, [{ pts: [[96, 233], [112, 230], [128, 234]], w: [1.2, 2.6, 1.2] }, { pts: [[112, 230], [104, 226]], w: [2.2, 0.8] }]),
    ],
};

// ---------------------------------------------------------------- white stork (facing left)
// HR, who brings each new agent. A white bird: paper inside a few long strokes, and a black wing.
export const stork = {
    feet: [128, 232],
    strokes: [
        B('bill', 0.86, [[60, 50], [40, 58], [26, 64], [12, 70]], [9.5, 7.5, 5.5, 1], { dry: { from: 0.75, k: 3, keep: 0.8, gap: 0.3, fan: 0, thin: 0.8, drift: 0.04 } }),
        // one sweep: over the head and down the back of the neck, pressing where the neck meets the body
        B('head and back of neck', 0.62, [[60, 46], [70, 39], [82, 45], [86, 70], [92, 94], [104, 108]], [1.2, 4.8, 2.2, 4.2, 5.4, 1], { dry: { from: 0.5, k: 3, gap: 0.5, keep: 0.6, drift: 0.1 } }),
        DOT('eye', 68, 48, 1.9),
        // one long stroke: chin, front of the neck, breast, belly
        B('neck, breast and belly', 0.6, [[62, 58], [66, 80], [74, 100], [88, 124], [112, 140], [148, 140]], [1.2, 4.4, 2.4, 5.8, 3.6, 0.5], { dry: { from: 0.45, k: 4, gap: 0.5, keep: 0.55, drift: 0.1 } }),
        B('black wing', 0.88, [[108, 108], [134, 118], [158, 134], [180, 151]], [14, 24, 26, 20], { edge: { side: 1, frac: 0.4, amt: 0.45 }, hair: { k: 4, amt: 0.5 }, dry: DRYB({ from: 0.3, k: 11, keep: 0.35, gap: 0.3, fan: 0.35, thin: 0.9, drift: 0.3 }) }),
        B('near leg', 0.84, [[120, 142], [118, 166], [117, 186], [115, 230]], [3.6, 2.2, 3, 1.8]),
        B('far leg', 0.66, [[130, 142], [133, 166], [135, 186], [140, 230]], [3, 1.8, 2.6, 1.6]),
        BM('toes', 0.78, [{ pts: [[100, 232], [114, 230], [126, 233]], w: [1.2, 2.4, 1.2] }, { pts: [[130, 232], [140, 230], [152, 232]], w: [1.2, 2.2, 1] }]),
    ],
};

// ---------------------------------------------------------------- long-eared owl (three-quarter view)
// The reviewer: the body turned to our right, the head turned to face us and tilted, as owls look
// at a thing they are about to judge. The body is one soft lean, not a column.
const tilt = (pts, [cx, cy], deg) => {
    const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
    return pts.map(([x, y]) => [+(cx + (x - cx) * c - (y - cy) * s).toFixed(1), +(cy + (x - cx) * s + (y - cy) * c).toFixed(1)]);
};
const HEAD = [104, 58];
const head = (pts) => tilt(pts, HEAD, -9);
const body = (pts) => tilt(pts, [104, 182], 5);
export const owl = {
    feet: [104, 182],
    strokes: [
        // each side of the face is one stroke: from the tip of the ear tuft round the facial disc to the chin
        B('near tuft and face', 0.86, head([[124, 18], [123, 38], [130, 57], [123, 77], [106, 89]]), [1, 7, 7.5, 5, 1.2], { dry: { from: 0.7, k: 3, gap: 0.4, keep: 0.7, drift: 0.1 } }),
        B('far tuft and face', 0.78, head([[84, 26], [83, 42], [80, 60], [84, 77], [94, 87]]), [1, 4.6, 4.6, 3.6, 1], { dry: { from: 0.7, k: 3, gap: 0.4, keep: 0.7, drift: 0.1 } }),
        B('brows', 0.6, head([[85, 52], [90, 55], [95, 61], [102, 55], [115, 50]]), [2, 1.8, 1, 2, 2.8]),
        DOT('far eye', ...head([[89, 62]])[0], 2.2),
        DOT('near eye', ...head([[108, 61]])[0], 2.8),
        B('bill', 0.9, head([[95, 63], [94, 70], [92, 76]]), [4, 2.4, 0.4]),
        // the back and the folded wing in one press of the side of the brush, leaning into the body
        B('wing', 0.74, body([[121, 90], [135, 112], [138, 140], [129, 166], [117, 184]]), [10, 22, 24, 16, 5], { edge: { side: -1, frac: 0.35, amt: 0.4 }, fringe: { n: 7, len: 3.2, side: 1, tilt: 0.9, from: 0.2, to: 0.7, base: 1 }, dry: DRYB({ from: 0.1, k: 11, keep: 0.55, gap: 0.5, fan: 0.06, drift: 0.14 }) }),
        // the breast, round as the bird breathes: one S of the brush, its hairs parting near the end
        B('breast', 0.64, body([[88, 90], [77, 103], [71, 123], [74, 147], [86, 166], [100, 178]]), [2.5, 6, 7.5, 6.5, 4, 1.2], { dry: { from: 0.35, k: 5, gap: 0.5, keep: 0.6, fan: 0.2, drift: 0.15 } }),
        BM('breast streaks', 0.6, [
            { pts: body([[89, 103], [91, 113]]), w: [3.2, 0.5] }, { pts: body([[102, 99], [103, 111]]), w: [3, 0.5] }, { pts: body([[114, 104], [113, 113]]), w: [2.2, 0.5] },
            { pts: body([[82, 124], [85, 135]]), w: [2.8, 0.5] }, { pts: body([[95, 120], [97, 133]]), w: [3.4, 0.5] }, { pts: body([[108, 125], [109, 137]]), w: [2.6, 0.5] },
            { pts: body([[87, 146], [90, 155]]), w: [2.6, 0.5] }, { pts: body([[100, 149], [102, 160]]), w: [2.8, 0.5] }, { pts: body([[112, 147], [112, 156]]), w: [2, 0.5] },
        ]),
        BM('feet', 0.86, [{ pts: [[96, 175], [98, 183], [102, 186]], w: [3.2, 2.6, 0.8] }, { pts: [[108, 175], [109, 183], [113, 186]], w: [3.2, 2.6, 0.8] }]),
    ],
};
