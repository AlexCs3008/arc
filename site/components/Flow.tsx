'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';

export interface FlowRun {
    agent: string;
    does: string;
    lane: number;
    x0: number;
    x1: number;
    t0: number;
    t1: number;
    xm: number;
    tm: number;
}

interface Props {
    length: number;
    runs: readonly FlowRun[];
    tints: Record<string, string>;
    says: readonly { text: string; x: number; t: number; quote: boolean }[];
    captions: readonly { t0: number; t1: number; text: string }[];
    fail: { x: number; t: number };
    end: { x: number; t: number };
    closing: ReactNode;
    steps: ReactNode;
}

// The drawing's own units. Main is the manager's line; runs fork below it and merge back.
const W = 960;
const H = 600;
const X0 = 150;
const SAYS_Y = 70;
const MAIN_Y = 170;
const LANE_Y = [270, 345, 420];
const VIEW = [0, 0, W, H].join(' ');
const CROSS = 8;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const at = (t: number, extra?: Record<string, string>) =>
    ({ animationDelay: `${t}s`, ...extra }) as CSSProperties;

// One real session, replayed as a drawing: the founder's words on top, main in the middle,
// each run a branch that forks, grows and merges. It plays by itself and starts again; the
// button holds it. With reduced motion the finished drawing stands still.
export default function Flow({ length, runs, tints, says, captions, fail, end, closing, steps }: Props) {
    const [round, setRound] = useState(0);
    const [held, setHeld] = useState(false);

    return (
        <div className={held ? 'flow held' : 'flow'}>
            <div className="flow-stage" key={round} aria-hidden="true">
                <svg viewBox={VIEW}>
                    <line className="flow-says-line" x1={X0} y1={SAYS_Y} x2={end.x} y2={SAYS_Y} />
                    <line
                        className="flow-main draw"
                        pathLength={1}
                        x1={X0}
                        y1={MAIN_Y}
                        x2={end.x}
                        y2={MAIN_Y}
                        style={at(0.4, { animationDuration: `${end.t - 0.4}s` })}
                    />
                    {says.map((s) => (
                        <line
                            key={s.text}
                            className="flow-tick pop"
                            x1={s.x}
                            y1={SAYS_Y}
                            x2={s.x}
                            y2={MAIN_Y}
                            style={at(s.t)}
                        />
                    ))}
                    {runs.map((r, i) => {
                        const y = LANE_Y[r.lane];
                        const tint = { '--c': tints[r.agent] } as CSSProperties;
                        const fork = `M ${r.x0 - 26} ${MAIN_Y} C ${r.x0 - 8} ${MAIN_Y} ${r.x0 - 18} ${y} ${r.x0} ${y} H ${r.x1}`;
                        const merge = `M ${r.x1} ${y} C ${r.x1 + (r.xm - r.x1) * 0.7} ${y} ${r.xm - (r.xm - r.x1) * 0.7} ${MAIN_Y} ${r.xm} ${MAIN_Y}`;
                        const dots = [0.35, 0.7, 1].map((f) => ({
                            x: r.x0 + (r.x1 - r.x0) * f,
                            t: r.t0 + (r.t1 - r.t0) * f,
                        }));
                        return (
                            <g key={i} style={tint}>
                                <path
                                    className="flow-run draw"
                                    pathLength={1}
                                    d={fork}
                                    style={at(r.t0, { animationDuration: `${r.t1 - r.t0}s` })}
                                />
                                <path
                                    className="flow-run draw"
                                    pathLength={1}
                                    d={merge}
                                    style={at(r.tm - 0.5, { animationDuration: '0.5s' })}
                                />
                                {dots.map((d) => (
                                    <circle
                                        key={d.x}
                                        className="flow-dot pop"
                                        cx={d.x}
                                        cy={y}
                                        r={5}
                                        style={at(d.t)}
                                    />
                                ))}
                                <circle
                                    className="flow-merge pop"
                                    cx={r.xm}
                                    cy={MAIN_Y}
                                    r={7}
                                    style={at(r.tm)}
                                />
                            </g>
                        );
                    })}
                    <g className="flow-fail pop" style={at(fail.t)}>
                        <line
                            x1={fail.x - CROSS}
                            y1={MAIN_Y - CROSS}
                            x2={fail.x + CROSS}
                            y2={MAIN_Y + CROSS}
                        />
                        <line
                            x1={fail.x - CROSS}
                            y1={MAIN_Y + CROSS}
                            x2={fail.x + CROSS}
                            y2={MAIN_Y - CROSS}
                        />
                    </g>
                    <circle className="flow-end pop" cx={end.x} cy={MAIN_Y} r={11} style={at(end.t)} />
                </svg>
                <span className="flow-lane caps" style={{ top: pct(SAYS_Y, H) }}>
                    Founder
                </span>
                <span className="flow-lane caps" style={{ top: pct(MAIN_Y, H) }}>
                    Manager
                </span>
                <span className="flow-lane caps" style={{ top: pct(LANE_Y[1], H) }}>
                    Agents
                </span>
                {says.map((s) => (
                    <span
                        key={s.text}
                        className={s.quote ? 'flow-say pop display' : 'flow-say pop display plain'}
                        style={at(s.t, { left: pct(s.x, W), top: pct(SAYS_Y, H) })}
                    >
                        {s.text}
                    </span>
                ))}
                {runs.map((r, i) => (
                    <span
                        key={i}
                        className="flow-name pop caps"
                        style={at(r.t0 + 0.3, {
                            left: pct(r.x0 + 4, W),
                            top: pct(LANE_Y[r.lane], H),
                            '--c': tints[r.agent],
                        })}
                    >
                        {r.agent}
                    </span>
                ))}
                <div className="flow-captions">
                    {captions.map((c) => (
                        <p
                            key={c.t0}
                            className="flow-caption"
                            style={at(c.t0, { animationDuration: `${c.t1 - c.t0}s` })}
                        >
                            {c.text}
                        </p>
                    ))}
                    <p
                        className="flow-caption last"
                        style={at(end.t, { animationDuration: `${length - end.t}s` })}
                        onAnimationEnd={() => setRound((n) => n + 1)}
                    >
                        {closing}
                    </p>
                </div>
            </div>
            <button
                type="button"
                className="flow-hold display"
                aria-pressed={held}
                onClick={() => setHeld((h) => !h)}
            >
                {held ? 'Play' : 'Pause'}
            </button>
            <div className="visually-hidden">{steps}</div>
        </div>
    );
}
