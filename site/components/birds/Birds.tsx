// Ink birds on the home tour. page.tsx loads this module, and with it the birds' stylesheet and
// scripts. Everything is drawn
// here, on the server; TourBirds.tsx only measures and moves what is already on the page. Without
// scripts or with reduced motion the birds are still drawings in their places (notebook-birds.css).
import '@/app/notebook-birds.css';
import type { ReactNode } from 'react';
import { HERON } from './ink/heron';
import { KINGFISHER } from './ink/kingfisher';
import { OWL } from './ink/owl';
import { QUETZAL } from './ink/quetzal';
import * as FLIGHT from './ink/quetzal-flight';
import { SWALLOW } from './ink/swallow';
import type { Drawing, Stroke } from './ink/types';
import { WREN } from './ink/wren';
import { frame, origin, PaintedBird, Paths, PencilLine, timing, viewBox, type Css } from './paint';
import TourBirds from './TourBirds';
import Watch from './Watch';

// The screens the quetzal (the guide) perches on; past the third it flies off, and it comes back to
// end the tour on the last.
const QUETZAL_SCREENS = [1, 2, 3, 8];

// The three role agents of screen 2, in the order they arrive. Each perches on a pencil line drawn
// out from its agent box into the margin (--gap from the box to its feet); --by0 is where that box's
// bottom sits in the figure when there is no script to measure it.
const ROLES = [
    { id: 'kingfisher', drawing: KINGFISHER, ink: 'var(--l0-ink)', gap: 64, by0: '32.8%' },
    { id: 'wren', drawing: WREN, ink: 'var(--l3-ink)', gap: 62, by0: '60%', flip: true },
    { id: 'swallow', drawing: SWALLOW, ink: 'var(--l0-ink)', gap: 74, by0: '87.1%', flip: true },
];

// A bird that lives on one screen's figure, standing on the box named `on` (measured by
// TourBirds.tsx), `at` along its top edge: the manager by the inbox it fills, the reviewer on itself.
const RESIDENTS: Record<number, { id: string; drawing: Drawing; ink: string; on: string; at: number }> = {
    4: { id: 'heron', drawing: HERON, ink: 'var(--l2-ink)', on: 'INBOX.md', at: 0.38 },
    6: { id: 'owl', drawing: OWL, ink: 'var(--l5-ink)', on: 'reviewer', at: 0.5 },
};

// The quetzal's drawings, once per page: perched (body and tail apart, so the tail can swing) and
// the flipbook of its flight (one body, three wing frames, three ripples of the tail).
function BirdDefs() {
    const q = QUETZAL.strokes;
    const def = (id: string, strokes: Stroke[]) => (
        <g id={id} style={{ fill: 'var(--l1-ink)' }}>
            <Paths strokes={strokes} />
        </g>
    );
    return (
        <svg className="bird-defs" width="0" height="0" aria-hidden="true" focusable="false">
            <defs>
                {def(
                    'q-body',
                    q.filter((s) => !s.tail),
                )}
                {def(
                    'q-tail',
                    q.filter((s) => s.tail),
                )}
                {def('qf-body', FLIGHT.QUETZAL_FLIGHT_BODY.strokes)}
                {[FLIGHT.QUETZAL_WING_UP, FLIGHT.QUETZAL_WING_MID, FLIGHT.QUETZAL_WING_DOWN].map((w, i) => (
                    <g key={i}>{def(`qf-wing-${i}`, w.strokes)}</g>
                ))}
                {[FLIGHT.QUETZAL_TAIL_A, FLIGHT.QUETZAL_TAIL_B, FLIGHT.QUETZAL_TAIL_C].map((t, i) => (
                    <g key={i}>{def(`qf-tail-${i}`, t.strokes)}</g>
                ))}
            </defs>
        </svg>
    );
}

// The page's shared drawings and the script that moves the birds.
export function Flock() {
    return (
        <>
            <BirdDefs />
            <TourBirds feet={QUETZAL.feet!} />
        </>
    );
}

// The quetzal on one screen's figure. Screens 1 and 8 face the text; screens 2 and 3 face into the
// figure. It stands on a pencil line along the panel's top edge, or on a wide screen's third figure
// on the tip of the top layer.
function Quetzal({ screen }: { screen: number }) {
    const q = QUETZAL;
    const faces = screen === 2 || screen === 3;
    return (
        <div
            className={screen === 1 ? 'q-perch' : 'q-perch later'}
            data-screen={screen}
            data-here={screen === 1 ? '' : undefined}
            data-flip={faces ? '' : undefined}
            style={frame(q)}
        >
            <PencilLine className="q-line" />
            <svg className="bird" viewBox={viewBox(q)} focusable="false">
                <g className="q-sway" style={origin(q.tail!)}>
                    <use href="#q-tail" />
                </g>
                <use href="#q-body" />
            </svg>
        </div>
    );
}

// A role bird on its pencil line, painted on when screen 2 comes up (TourBirds.tsx).
function RoleBird({ role, i }: { role: (typeof ROLES)[number]; i: number }) {
    const d = role.drawing;
    const style: Css = {
        ...frame(d),
        '--gap': `${role.gap}px`,
        '--by0': role.by0,
        '--b': `${i * 150}ms`,
        '--end': `${timing(d).end}ms`,
    };
    return (
        <div className="rb" data-role={role.id} data-flip={role.flip ? '' : undefined} style={style}>
            <PencilLine className="rb-line paint-line" />
            <PaintedBird drawing={d} ink={role.ink} id={role.id} />
        </div>
    );
}

// A screen's own bird, painted on when the screen has come up (Watch.tsx).
function TourResident({ screen }: { screen: number }) {
    const r = RESIDENTS[screen];
    const style: Css = { ...frame(r.drawing), '--end': `${timing(r.drawing).end}ms` };
    return (
        <div className="resident" data-place={`tour-${r.id}`} data-on={r.on} data-at={r.at} style={style}>
            <PaintedBird drawing={r.drawing} ink={r.ink} id={`tour-${r.id}`} />
            <Watch />
        </div>
    );
}

// A figure with its birds: a layer over the figure's panel, in the same grid cell, so the birds are
// placed by the panel's own edges and the layout does not move.
export function Perch({ screen, children }: { screen: number; children: ReactNode }) {
    return (
        <div className="birds-stage">
            {children}
            <div className="birds-layer" aria-hidden="true">
                {screen === 2 && (
                    <div className="roles">
                        {ROLES.map((r, i) => (
                            <RoleBird key={r.id} role={r} i={i} />
                        ))}
                    </div>
                )}
                {RESIDENTS[screen] && <TourResident screen={screen} />}
                {QUETZAL_SCREENS.includes(screen) && <Quetzal screen={screen} />}
            </div>
        </div>
    );
}
