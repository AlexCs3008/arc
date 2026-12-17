// What every ink bird of the notebook preview is drawn with: its strokes, the frame that hangs it by
// its feet, the pencil line it stands on, and the masks that paint it on stroke by stroke. Server
// only; the timing and the motion are in notebook-birds.css.
import type { CSSProperties } from 'react';
import type { Drawing, Stroke } from './ink/types';

export type Css = CSSProperties & Record<`--${string}`, string | number>;

// A drawing's box and the point under its feet, in drawing units, for the CSS that hangs it there.
export function frame(d: Drawing): Css {
    const [x0, y0, x1, y1] = d.box;
    const [fx, fy] = d.feet ?? [x0, y0];
    return { '--w': x1 - x0, '--h': y1 - y0, '--fx': fx - x0, '--fy': fy - y0 };
}

export const viewBox = ({ box: [x0, y0, x1, y1] }: Drawing) => `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
export const origin = ([x, y]: [number, number]) => ({ transformOrigin: `${x}px ${y}px` });

export function Paths({ strokes }: { strokes: Stroke[] }) {
    return strokes.flatMap((s, i) =>
        s.p.map(([o, d], j) => <path key={`${i}-${j}`} fillOpacity={o} d={d} />),
    );
}

// A short pencil line, the founder's mark, drawn from the left end to the right one.
export function PencilLine({ className }: { className: string }) {
    return (
        <svg className={className} viewBox="0 0 100 8" preserveAspectRatio="none" focusable="false">
            <path d="M0 3.4C28 5 62 4.9 100 3.1" pathLength={1} />
        </svg>
    );
}

// When each stroke is painted: it takes longer the longer it is, and starts before the one before it
// ends. `end` is when the last one is done, for the settle that follows.
export function timing(d: Drawing) {
    const takes = d.strokes.map((s) => (s.l ? Math.min(220, Math.max(70, 40 + s.l * 1.8)) : 40));
    const starts = takes.map((_, j) => takes.slice(0, j).reduce((a, t) => a + t * 0.72, 0));
    return { takes, starts, end: Math.round(starts.at(-1)! + takes.at(-1)! + 60) };
}

// A bird that can be painted on: each stroke under a mask along its centreline, in painting order.
// Painted or not, the drawing is all there; the CSS decides whether the masks run.
export function PaintedBird({ drawing: d, ink, id }: { drawing: Drawing; ink: string; id: string }) {
    const { takes, starts } = timing(d);
    const [x0, y0, x1, y1] = d.box;
    return (
        <svg className="bird" viewBox={viewBox(d)} style={{ fill: ink }} focusable="false">
            {d.strokes.map((s, j) => {
                const mask = `paint-${id}-${j}`;
                const style: Css = {
                    '--d': `${Math.round(starts[j])}ms`,
                    '--t': `${Math.round(takes[j])}ms`,
                    '--m': `url(#${mask})`,
                };
                return (
                    <g key={j} className={s.s ? 'paint-stroke' : 'paint-stroke paint-dot'} style={style}>
                        {s.s && (
                            <mask
                                id={mask}
                                maskUnits="userSpaceOnUse"
                                x={x0 - 40}
                                y={y0 - 40}
                                width={x1 - x0 + 80}
                                height={y1 - y0 + 80}
                            >
                                <path
                                    className="paint-path"
                                    d={s.s}
                                    pathLength={1}
                                    fill="none"
                                    stroke="#fff"
                                    strokeWidth={s.w}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </mask>
                        )}
                        <g
                            className={s.tail ? 'paint-tail' : undefined}
                            style={s.tail && d.tail ? origin(d.tail) : undefined}
                        >
                            <Paths strokes={[s]} />
                        </g>
                    </g>
                );
            })}
        </svg>
    );
}
