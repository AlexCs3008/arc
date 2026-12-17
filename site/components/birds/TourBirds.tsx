'use client';

import { useEffect, useRef } from 'react';

// Places the birds by what they perch on, flies the quetzal between its perches as the tour turns
// (screens 1 to 3, then off the page until it comes back to the last), and brings the role birds
// of screen 2 in when that screen comes up. It reads the tour's own track: the bird leaves as soon as
// the page starts to turn, toward the page it is turning to, and turns back if the page does.
// Flights only with motion allowed and the figure beside the text; on a phone every screen keeps
// its own quetzal.

type At = { x: number; y: number; s: number; f: number; o: number };
type Flight = { from: At; to: number | null; t0: number; dur: number; air: boolean; top: number };

const WINGS = [0, 1, 2, 1]; // up, level, down, level
// The flight drawings, in their own units: where the perched feet would be, the middle of the body
// (the bird turns about it), the base of the streamers, and how far the raised wings reach above.
const FLIGHT_FEET = [59, 121];
const FLIGHT_BODY = [58, 60];
const FLIGHT_TAIL = [92, 65];
const WING_REACH = 120;

const bezier = (a: number, b: number, c: number, d: number, t: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;

// Straight up from the perch, across high through the paper above the figures, and down onto the
// next perch. `top` is the highest the feet may go.
const path = (from: At, end: At, top: number, e: number) => {
    const dx = end.x - from.x;
    const peak = Math.max(top, Math.min(from.y, end.y) - Math.min(150, Math.max(60, Math.abs(dx) * 0.35)));
    const c = (peak - (from.y + end.y) / 8) / 0.75;
    return [bezier(from.x, from.x + dx * 0.05, end.x - dx * 0.05, end.x, e), bezier(from.y, c, c, end.y, e)];
};

const percent = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Which way the bird faces, k of the way through a turn from facing a to facing b (1 is left, -1
// right): it narrows to its edge and opens the other way, so a turn is a few frames, not a flip.
const turn = (a: number, b: number, k: number) => {
    const from = Math.acos(Math.max(-1, Math.min(1, a)));
    return Math.cos(from + (Math.acos(b) - from) * clamp(k));
};

export default function TourBirds({ feet }: { feet: [number, number] }) {
    const flyer = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const track = document.querySelector<HTMLElement>('.tour-track');
        const el = flyer.current;
        if (!track || !el) return;
        const perches = new Map<number, HTMLElement>();
        for (const p of document.querySelectorAll<HTMLElement>('.q-perch'))
            perches.set(Number(p.dataset.screen) - 1, p);
        const roles = document.querySelector<HTMLElement>('.roles');

        // The perches that depend on the figure's drawing, as shares of its panel: the tip of the
        // top layer on screen 3, each agent box on screen 2, and the box a screen's own bird stands on.
        const measure = () => {
            for (const r of document.querySelectorAll<HTMLElement>('.birds-layer > .resident[data-on]')) {
                const layer = r.parentElement!.getBoundingClientRect();
                const box = [
                    ...(r.closest('.birds-stage')?.querySelectorAll(':scope > svg rect') ?? []),
                ].find((x) => x.parentElement?.textContent?.includes(r.dataset.on!));
                if (!box || !layer.width) continue;
                const b = box.getBoundingClientRect();
                const at = b.left + b.width * Number(r.dataset.at ?? 0.5);
                r.style.setProperty('--x', percent(at - layer.left, layer.width));
                r.style.setProperty('--y', percent(b.top - layer.top, layer.height));
            }
            const tip = perches.get(2);
            const layer = tip?.parentElement?.getBoundingClientRect();
            const top = document.querySelector(
                '#screen-3 .birds-stage > svg g:last-of-type > path:nth-of-type(2)',
            );
            if (tip && layer && top) {
                const r = top.getBoundingClientRect();
                tip.style.setProperty('--tip-x', percent(r.left - layer.left, layer.width));
                tip.style.setProperty('--tip-y', percent(r.top + r.height / 2 - layer.top, layer.height));
            }
            const panel = roles?.parentElement?.getBoundingClientRect();
            const boxes = [...document.querySelectorAll('#screen-2 .birds-stage > svg rect')].filter((r) =>
                r.parentElement?.textContent?.includes('agent'),
            );
            if (!roles || !panel) return;
            roles.querySelectorAll<HTMLElement>('.rb').forEach((b, i) => {
                const r = boxes[i]?.getBoundingClientRect();
                if (!r) return;
                b.style.setProperty('--bx', percent(r.right - panel.left, panel.width));
                b.style.setProperty('--by', percent(r.bottom - panel.top, panel.height));
            });
        };
        measure();

        const motion = matchMedia('(prefers-reduced-motion: no-preference)');
        const wide = matchMedia('(min-width: 861px)');
        const sitting = el.querySelector<SVGGElement>('.q-sitting');
        const flying = el.querySelector<SVGGElement>('.q-flying');
        const wings = [...el.querySelectorAll<SVGUseElement>('.q-wing')];
        const tails = [...el.querySelectorAll<SVGUseElement>('.q-tail')];
        if (!motion.matches || !sitting || !flying) return;

        let scale = 0.5;
        const header = document.querySelector('.site-header');
        // Where the bird sits on a screen, on the page; off to the right when it has no perch there.
        const spot = (i: number | null): At => {
            const p = i === null ? undefined : perches.get(i);
            if (!p) return { x: innerWidth + 160, y: highest() + 100, s: scale * 0.7, f: 1, o: 0.2 };
            const r = p.getBoundingClientRect();
            scale = parseFloat(getComputedStyle(p).getPropertyValue('--q')) || scale;
            return { x: r.x, y: r.y, s: scale, f: p.dataset.flip === undefined ? 1 : -1, o: 1 };
        };
        // The highest the feet may fly: the raised wings stay clear of the header.
        const highest = () => (header?.getBoundingClientRect().bottom ?? 0) + WING_REACH * scale + 18;

        const at = () => Math.round(track.scrollLeft / track.clientWidth);
        const perch = (i: number) => (perches.has(i) ? i : null);
        let home: number | null = perch(at());
        for (const [i, p] of perches) p.toggleAttribute('data-here', i === home);
        let flight: Flight | null = null;
        let now = spot(home);
        let raf = 0;

        // speed: 0 on a perch, 1 at full flight.
        const draw = (to: At, pose: 'sit' | 'fly', angle: number, t: number, speed: number) => {
            sitting.style.visibility = pose === 'sit' ? 'inherit' : 'hidden';
            flying.style.visibility = pose === 'fly' ? 'inherit' : 'hidden';
            const wing = WINGS[Math.floor(t / 75) % 4];
            const tail = Math.floor(t / 130) % 3;
            // The streamers trail behind once it is flying, swing down to hang as it lands, and trail in a
            // slow wave on top of the flipbook's ripple.
            const hang = (80 - (angle * 180) / Math.PI) * (1 - Math.min(1, speed));
            const sway = hang + Math.sin((t / 700) * 2 * Math.PI) * 4;
            wings.forEach((w, i) => (w.style.visibility = i === wing ? 'inherit' : 'hidden'));
            tails.forEach((w, i) => {
                w.style.visibility = i === tail ? 'inherit' : 'hidden';
                w.setAttribute('transform', `rotate(${sway.toFixed(2)} ${FLIGHT_TAIL[0]} ${FLIGHT_TAIL[1]})`);
            });
            const [bx, by] = [FLIGHT_BODY[0] - FLIGHT_FEET[0], FLIGHT_BODY[1] - FLIGHT_FEET[1]];
            const turn =
                pose === 'fly'
                    ? ` translate(${bx}px, ${by}px) rotate(${angle}rad) translate(${-bx}px, ${-by}px)`
                    : '';
            el.style.transform = `translate(${to.x}px, ${to.y}px) scale(${to.f * to.s}, ${to.s})${turn}`;
            el.style.opacity = String(to.o);
            el.style.visibility = 'visible';
        };

        const land = (to: number | null) => {
            flight = null;
            home = to;
            el.style.visibility = 'hidden';
            const p = to === null ? undefined : perches.get(to);
            if (!p) return;
            p.classList.remove('q-land');
            p.setAttribute('data-here', '');
            void p.offsetWidth;
            p.classList.add('q-land');
        };

        const frame = (t: number) => {
            raf = 0;
            if (!flight) return;
            const { from, to, t0, dur, air, top } = flight;
            const u = Math.min(1, (t - t0) / dur);
            // A spring off the perch, then slowing all the way into the next one.
            const e = 1 - (1 - u) ** (air ? 2 : 2.6);
            const end = spot(to);
            const [x, y] = path(from, end, top, e);
            const [x0, y0] = path(from, end, top, Math.max(0, e - 0.01));
            const [x1, y1] = path(from, end, top, Math.min(1, e + 0.01));
            // It takes off with wings already raised, and folds them as it lands.
            const sitAt = to !== null && u > 0.95 ? end : null;
            // It leaves facing the way it sat and turns as it climbs clear of the figure; if the next
            // perch faces the other way, it turns again as it comes down onto it.
            const way = end.x > from.x ? -1 : 1;
            const f =
                e < 0.5
                    ? turn(from.f, way, air ? e / 0.16 : (e - 0.2) / 0.16)
                    : turn(way, to === null ? way : end.f, (e - 0.68) / 0.16);
            // The body follows the path: steeply nose up on the climb, so the streamers fall behind it and
            // not across the page, and gently nose down on the descent.
            const tilt = Math.atan2(y1 - y0, -Math.abs(x1 - x0)) - Math.PI;
            const angle = Math.max(-0.5, Math.min(1.1, Math.atan2(Math.sin(tilt), Math.cos(tilt)) * 0.8));
            now = { x, y, s: from.s + (end.s - from.s) * e, f, o: from.o + (end.o - from.o) * e };
            draw(now, sitAt ? 'sit' : 'fly', angle, t - t0, Math.min(1, (1 - u) / 0.3));
            if (u < 1) raf = requestAnimationFrame(frame);
            else land(to);
        };

        const fly = (to: number | null) => {
            if (flight ? flight.to === to : home === to) return;
            const from = flight ? now : spot(home);
            const air = flight !== null || home === null;
            // Leaving the tour's pages it flies lower, so the raised wings pass under the page number.
            const low = to === null ? 60 : 0;
            if (home !== null) perches.get(home)?.removeAttribute('data-here');
            home = null;
            const end = spot(to);
            const dur = Math.min(1250, 900 + Math.hypot(end.x - from.x, end.y - from.y) * 0.4);
            flight = { from, to, t0: performance.now(), dur, air, top: highest() + low };
            if (!raf) raf = requestAnimationFrame(frame);
        };
        const go = (i: number) => {
            if (wide.matches) fly(perch(i));
        };

        // The role birds of screen 2: waiting off the page, arriving, then simply there.
        let landed = 0;
        const arrive = (state: 'wait' | 'go' | 'here') => {
            if (!roles || roles.dataset.arrive === state) return;
            if (state === 'go' && roles.dataset.arrive !== 'wait') return;
            roles.dataset.arrive = state;
            clearTimeout(landed);
            if (state === 'go') landed = window.setTimeout(() => arrive('here'), 4000);
        };
        if (at() !== 1) arrive('wait');

        let last = track.scrollLeft / track.clientWidth;
        let settle = 0;
        const onScroll = () => {
            const pos = track.scrollLeft / track.clientWidth;
            const dir = Math.sign(pos - last);
            last = pos;
            go(dir > 0 ? Math.ceil(pos - 0.02) : dir < 0 ? Math.floor(pos + 0.02) : Math.round(pos));
            if (Math.round(pos) === 1) arrive('go');
            clearTimeout(settle);
            settle = window.setTimeout(() => {
                measure();
                go(at());
                if (at() !== 1) arrive('wait');
            }, 160);
        };
        track.addEventListener('scroll', onScroll, { passive: true });
        addEventListener('resize', measure);
        return () => {
            track.removeEventListener('scroll', onScroll);
            removeEventListener('resize', measure);
            cancelAnimationFrame(raf);
            clearTimeout(settle);
            clearTimeout(landed);
        };
    }, []);

    const [fx, fy] = feet;
    return (
        <div ref={flyer} className="q-flyer" aria-hidden="true">
            <svg width="1" height="1">
                <g className="q-sitting">
                    <use href="#q-tail" x={-fx} y={-fy} />
                    <use href="#q-body" x={-fx} y={-fy} />
                </g>
                <g className="q-flying" transform={`translate(${-FLIGHT_FEET[0]} ${-FLIGHT_FEET[1]})`}>
                    {[0, 1, 2].map((i) => (
                        <use key={`t${i}`} className="q-tail" href={`#qf-tail-${i}`} />
                    ))}
                    <use href="#qf-body" />
                    {[0, 1, 2].map((i) => (
                        <use key={`w${i}`} className="q-wing" href={`#qf-wing-${i}`} />
                    ))}
                </g>
            </svg>
        </div>
    );
}
