// The brush engine behind the website's ink birds (notebook look). A stroke is a centreline (points
// the brush passes through) and a pressure profile (widths along it); it is baked into filled
// outlines: the edge swells, tapers and wobbles a little, and where the brush runs dry the stroke
// splits into bristles. Used by build.mjs; to regenerate the drawings: node scripts/site-birds/build.mjs

// Simplification tolerances, in drawing units: below what shows at the sizes the site draws them.
const TOL = 0.4;
const SPINE_TOL = 0.8;

export function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function noise1(r, n) {
    const v = Array.from({ length: n + 2 }, () => r() * 2 - 1);
    return (t) => {
        const x = Math.max(0, Math.min(1, t)) * n;
        const i = Math.min(n - 1, Math.floor(x));
        const f = x - i;
        const u = (1 - Math.cos(f * Math.PI)) / 2;
        return v[i] * (1 - u) + v[i + 1] * u;
    };
}

// Centripetal Catmull-Rom through the points.
function crPoint(p0, p1, p2, p3, t) {
    const d = (a, b) => Math.max(1e-4, Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5));
    const t0 = 0, t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
    const tt = t1 + (t2 - t1) * t;
    const L = (a, b, ta, tb) => {
        const u = (tt - ta) / (tb - ta);
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    };
    const A1 = L(p0, p1, t0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
    const B1 = L(A1, A2, t0, t2), B2 = L(A2, A3, t1, t3);
    return L(B1, B2, t1, t2);
}

function spline(pts) {
    const n = pts.length;
    const a = pts[0], b = pts[1], y = pts[n - 2], z = pts[n - 1];
    const P = [[2 * a[0] - b[0], 2 * a[1] - b[1]], ...pts, [2 * z[0] - y[0], 2 * z[1] - y[1]]];
    const dense = [];
    for (let i = 1; i <= n - 1; i++) {
        const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
        const k = Math.max(6, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.4));
        for (let j = 0; j < k; j++) dense.push(crPoint(p0, p1, p2, p3, j / k));
    }
    dense.push(pts[n - 1]);
    return dense;
}

// Resample a dense polyline at an even spacing along its length.
function resample(dense, step) {
    const L = [0];
    for (let i = 1; i < dense.length; i++) L.push(L[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
    const total = L[L.length - 1];
    const n = Math.max(8, Math.ceil(total / step));
    const out = [];
    let j = 0;
    for (let i = 0; i <= n; i++) {
        const s = (i / n) * total;
        while (j < L.length - 2 && L[j + 1] < s) j++;
        const u = L[j + 1] > L[j] ? (s - L[j]) / (L[j + 1] - L[j]) : 0;
        out.push([dense[j][0] + (dense[j + 1][0] - dense[j][0]) * u, dense[j][1] + (dense[j + 1][1] - dense[j][1]) * u]);
    }
    return { pts: out, total };
}

// Width profile: an array of widths at even steps, or of [t, w] pairs. Smooth (Hermite).
function profile(w) {
    const P = typeof w[0] === 'number' ? w.map((v, i) => [i / (w.length - 1), v]) : w;
    return (t) => {
        if (t <= P[0][0]) return P[0][1];
        if (t >= P[P.length - 1][0]) return P[P.length - 1][1];
        let i = 0;
        while (P[i + 1][0] < t) i++;
        const [t0, y0] = P[i], [t1, y1] = P[i + 1];
        const m = (k) => {
            const a = P[Math.max(0, k - 1)], b = P[Math.min(P.length - 1, k + 1)];
            return (b[1] - a[1]) / (b[0] - a[0] || 1);
        };
        const h = t1 - t0, u = (t - t0) / h;
        const h00 = 2 * u ** 3 - 3 * u ** 2 + 1, h10 = u ** 3 - 2 * u ** 2 + u, h01 = -2 * u ** 3 + 3 * u ** 2, h11 = u ** 3 - u ** 2;
        return Math.max(0, h00 * y0 + h10 * h * m(i) + h01 * y1 + h11 * h * m(i + 1));
    };
}

// Drop points that sit on a straight run, so the path data stays small (Douglas-Peucker).
function simplify(pts, tol) {
    if (pts.length < 3) return pts;
    const keep = new Uint8Array(pts.length);
    keep[0] = keep[pts.length - 1] = 1;
    const stack = [[0, pts.length - 1]];
    while (stack.length) {
        const [a, b] = stack.pop();
        let md = 0, mi = -1;
        const [ax, ay] = pts[a], [bx, by] = pts[b];
        const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1e-9;
        for (let i = a + 1; i < b; i++) {
            const d = Math.abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / len;
            if (d > md) {
                md = d;
                mi = i;
            }
        }
        if (md > tol && mi > 0) {
            keep[mi] = 1;
            stack.push([a, mi], [mi, b]);
        }
    }
    return pts.filter((_, i) => keep[i]);
}

// Compact relative path data: numbers to one decimal, deltas taken between rounded points.
const num = (v) => (Math.round(v * 10) / 10).toString().replace(/^(-?)0\./, '$1.');
function compactPath(pts, close) {
    const r = pts.map(([x, y]) => [Math.round(x * 10), Math.round(y * 10)]);
    let d = 'M' + num(r[0][0] / 10) + ' ' + num(r[0][1] / 10) + 'l';
    let prev = '';
    for (let i = 1; i < r.length; i++) {
        const dx = r[i][0] - r[i - 1][0], dy = r[i][1] - r[i - 1][1];
        if (!dx && !dy) continue;
        for (const v of [dx / 10, dy / 10]) {
            const t = num(v);
            const sep = prev === '' || t[0] === '-' || (t[0] === '.' && /\.\d*$/.test(prev)) ? '' : ' ';
            d += sep + t;
            prev = t;
        }
    }
    return d + (close ? 'z' : '');
}

// A closed outline; dropped when too small to show.
function polyPath(pts) {
    const s = simplify(pts, TOL);
    return s.length < 3 ? '' : compactPath(s, true);
}

// One ribbon along the centreline between t0 and t1.
// off(t): lateral offset of the ribbon centre, hw(t): half width; each side wobbles.
function ribbon(C, T, N, t0, t1, off, hwA, hwB, capStart, capEnd) {
    const n = C.length - 1;
    const i0 = Math.max(0, Math.floor(t0 * n)), i1 = Math.min(n, Math.ceil(t1 * n));
    const A = [], B = [];
    for (let i = i0; i <= i1; i++) {
        const t = i / n, o = off(t), a = hwA(t), b = hwB(t);
        A.push([C[i][0] + N[i][0] * (o + a), C[i][1] + N[i][1] * (o + a)]);
        B.push([C[i][0] + N[i][0] * (o - b), C[i][1] + N[i][1] * (o - b)]);
    }
    const out = [...A];
    // half circle from point `from` to point `to` around their midpoint, bulging along dirSign * tangent
    const cap = (i, from, to, dirSign) => {
        const mx = (from[0] + to[0]) / 2, my = (from[1] + to[1]) / 2;
        const rx = from[0] - mx, ry = from[1] - my;
        const tx = T[i][0] * dirSign, ty = T[i][1] * dirSign;
        const r = Math.hypot(rx, ry);
        const pts = [];
        for (let k = 1; k < 8; k++) {
            const ang = (k / 8) * Math.PI;
            pts.push([mx + rx * Math.cos(ang) + tx * r * Math.sin(ang), my + ry * Math.cos(ang) + ty * r * Math.sin(ang)]);
        }
        return pts;
    };
    if (capEnd) out.push(...cap(i1, A[A.length - 1], B[B.length - 1], 1));
    out.push(...B.reverse());
    if (capStart) out.push(...cap(i0, B[B.length - 1], A[0], -1));
    return out;
}

// A brush stroke. Returns { d, d2, d3, spine, len, wmax }: the stroke, its hair streaks, its darker
// edge, its centreline, its length and its widest press.
//   pts     centreline points
//   w       pressure profile (widths)
//   seed    randomness
//   jit     edge wobble as a fraction of the half width (sides a and b)
//   cap     [start, end] round caps (true) or none
//   dry     { from, k, gap, fan, keep, thin, drift } the stroke splits into k bristles after `from`
//   fringe  short tapering hairs standing out from one edge (crests, ruffled feathers)
//   hair    thin darker lanes inside the stroke, where some hairs held more ink
//   edge    a graded load: one edge of the stroke darker
export function brush(spec) {
    const { pts, w, seed = 1, jit = [0.1, 0.1], freq = 1, cap = [true, false], dry = null, step = 0.9 } = spec;
    const { pts: C, total } = resample(spline(pts), step);
    const n = C.length - 1;
    const T = C.map((_, i) => {
        const a = C[Math.max(0, i - 1)], b = C[Math.min(n, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
        return [dx / l, dy / l];
    });
    const N = T.map(([x, y]) => [-y, x]);
    const W = profile(w);
    const r = rng(seed);
    const segs = Math.max(3, Math.round((total / 22) * freq));
    const nA = noise1(r, segs), nB = noise1(r, segs);
    const fine = noise1(r, Math.max(6, Math.round(total / 4)));
    const hwA = (t) => (W(t) / 2) * (1 + jit[0] * (0.75 * nA(t) + 0.25 * fine(t)));
    const hwB = (t) => (W(t) / 2) * (1 + jit[1] * nB(t));
    const subpaths = [];
    if (!dry) {
        subpaths.push(ribbon(C, T, N, 0, 1, () => 0, hwA, hwB, cap[0] && W(0) > 1.2, cap[1] && W(1) > 1.2));
    } else {
        const { from = 0.6, k = 6, gap = 0.35, fan = 0.15, keep = 0.5, thin = 0.55, drift: dr = 0.4 } = dry;
        subpaths.push(ribbon(C, T, N, 0, Math.min(1, from + 0.03), () => 0, hwA, hwB, cap[0] && W(0) > 1.2, false));
        for (let j = 0; j < k; j++) {
            const u = ((j + 0.5) / k - 0.5) * 2; // -1..1 across the brush
            const reach = r() < keep ? 1 : from + (1 - from) * (0.35 + 0.6 * r());
            const wid = 0.75 + 0.5 * r();
            const drift = (r() - 0.5) * dr;
            const start = from - 0.02;
            const off = (t) => {
                const p = Math.max(0, (t - start) / (1 - start));
                return u * (W(t) / 2) * (1 - 1 / k) * (1 + fan * p) + (drift * p * W(t)) / 2;
            };
            const hw = (t) => {
                const p = Math.max(0, (t - start) / (reach - start));
                const tip = p > 0.8 ? Math.max(0, (1 - p) / 0.2) : 1;
                return (W(t) / (2 * k)) * (1.5 - (1.5 - thin) * Math.min(1, p * 1.2)) * wid * tip;
            };
            let pieces = [[start, reach]];
            if (r() < gap) {
                const g0 = start + (reach - start) * (0.25 + 0.45 * r());
                const g1 = Math.min(reach - 0.02, g0 + (reach - start) * (0.08 + 0.2 * r()));
                pieces = [[start, g0], [g1, reach]];
            }
            for (const [a, b] of pieces) {
                if (b - a < 0.01) continue;
                const taper = (t) => {
                    const p = (t - a) / (b - a);
                    const e = Math.min(1, p / 0.12, (1 - p) / 0.18);
                    return a === start ? Math.min(1, (1 - p) / 0.18) : Math.max(0, e);
                };
                subpaths.push(ribbon(C, T, N, a, b, off, (t) => hw(t) * Math.max(0, taper(t)), (t) => hw(t) * Math.max(0, taper(t)), false, false));
            }
        }
    }
    if (spec.fringe) {
        const { n = 10, len = 4, side = 1, tilt = 0.4, from = 0, to = 1, base = 1.6 } = spec.fringe;
        for (let j = 0; j < n; j++) {
            const t = from + (to - from) * ((j + 0.3 + 0.4 * r()) / n);
            const i = Math.round(t * (C.length - 1));
            const h = side > 0 ? hwA(t) : hwB(t);
            const nx = N[i][0] * side, ny = N[i][1] * side, tx = T[i][0], ty = T[i][1];
            const ex = C[i][0] + nx * (h - 1.2), ey = C[i][1] + ny * (h - 1.2);
            const l = len * (0.6 + 0.8 * r());
            const tl = tilt * (0.7 + 0.6 * r());
            const b = base * (0.7 + 0.6 * r());
            const ax = ex + (nx + tx * tl) * l, ay = ey + (ny + ty * tl) * l;
            subpaths.push([
                [ex - tx * b, ey - ty * b],
                [(ex + ax) / 2 - tx * b * 0.35, (ey + ay) / 2 - ty * b * 0.35],
                [ax, ay],
                [(ex + ax) / 2 + tx * b * 0.35, (ey + ay) / 2 + ty * b * 0.35],
                [ex + tx * b, ey + ty * b],
            ]);
        }
    }
    const d = subpaths.map((p) => polyPath(p)).join('');
    let d2 = '';
    if (spec.hair) {
        const { k = 5, span = [0.05, 0.95], width = 0.5 } = spec.hair;
        const lanes = [];
        for (let j = 0; j < k; j++) {
            const u = (r() * 2 - 1) * 0.75;
            const a = span[0] + r() * 0.3 * (span[1] - span[0]);
            const b = span[1] - r() * 0.35 * (span[1] - span[0]);
            const hw0 = (width / k) * (0.6 + 0.8 * r());
            const off = (t) => (u * W(t)) / 2;
            const hw = (t) => {
                const p = (t - a) / (b - a);
                return (W(t) / 2) * hw0 * Math.max(0, Math.min(1, p / 0.2, (1 - p) / 0.25));
            };
            lanes.push(polyPath(ribbon(C, T, N, a, b, off, hw, hw, false, false)));
        }
        d2 = lanes.join('');
    }
    let d3 = '';
    if (spec.edge) {
        const { side = 1, frac = 0.45, from = 0, to = 1 } = spec.edge;
        const off = (t) => side * (W(t) / 2) * (1 - frac);
        const hw = (t) => {
            const p = (t - from) / (to - from);
            return (W(t) / 2) * frac * Math.max(0, Math.min(1, p / 0.1, (1 - p) / 0.15));
        };
        const ha = (t) => (side > 0 ? Math.min(hw(t), hwA(t) - off(t)) : hw(t));
        const hb = (t) => (side < 0 ? Math.min(hw(t), hwB(t) + off(t)) : hw(t));
        d3 = polyPath(ribbon(C, T, N, from, to, off, (t) => Math.max(0, ha(t)), (t) => Math.max(0, hb(t)), false, false));
    }
    const spine = compactPath(simplify(C, SPINE_TOL), false);
    let wmax = 0;
    for (let i = 0; i <= 40; i++) wmax = Math.max(wmax, W(i / 40));
    return { d, d2, d3, spine, len: total, wmax };
}
