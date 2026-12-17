// Drawn figures for the tour (D-015): flat colour, a dark outline, labels inside the drawing so the
// edge of the screen can never cut them. Every count and label comes from the content files.
import type { Architecture } from '@/lib/architecture';
import type { Session } from '@/lib/evidence';
import { SCORES } from '@/lib/evidence';
import { LAYER_HEX, WHAT_ARC_IS } from '@/lib/site';

// The colours are the page's tokens (globals.css), so a figure follows the page's look.
const INK = 'var(--fg)';
const LINE = 'var(--line-strong)';
const PAPER = 'var(--surface)';
const MUTED = 'var(--muted)';
const DASH = 'var(--fig-dash, #6a6b72)';
const tint = (colour: string, percent: number) => `color-mix(in srgb, ${colour} ${percent}%, ${PAPER})`;
const box = (x: number, y: number, w: number, h: number) => [x, y, w, h].join(' ');

function Arrow({ id }: { id: string }) {
    return (
        <defs>
            <marker
                id={id}
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
            >
                <path d="M0 0 L10 5 L0 10 z" fill={INK} />
            </marker>
        </defs>
    );
}

function Lines({
    x,
    y,
    lines,
    size = 15,
    weight = 500,
    anchor = 'middle',
    fill = INK,
}: {
    x: number;
    y: number;
    lines: string[];
    size?: number;
    weight?: number;
    anchor?: 'start' | 'middle' | 'end';
    fill?: string;
}) {
    const top = y - ((lines.length - 1) * size * 1.2) / 2;
    return (
        <text
            x={x}
            y={top}
            textAnchor={anchor}
            dominantBaseline="central"
            fontSize={size}
            fontWeight={weight}
            fill={fill}
        >
            {lines.map((l, i) => (
                <tspan key={l} x={x} dy={i === 0 ? 0 : size * 1.2}>
                    {l}
                </tspan>
            ))}
        </text>
    );
}

// The study as a loop: work, review, propose, publish.
export function LoopFigure({ version }: { version: string }) {
    const c = { x: 210, y: 160 };
    const r = 126;
    const boxes = [
        { a: -90, lines: ['Work with', 'agents'] },
        { a: 0, lines: ['Review each', 'session'] },
        { a: 90, lines: ['Propose', 'a change'] },
        { a: 180, lines: ['Publish a', 'new version'] },
    ];
    const at = (deg: number) => [
        c.x + r * Math.cos((deg * Math.PI) / 180),
        c.y + r * Math.sin((deg * Math.PI) / 180),
    ];
    return (
        <svg
            className="figure"
            viewBox="0 0 420 320"
            role="img"
            aria-label="The study as a loop: work with agents, review each session, propose a change, publish a new version, and work again."
        >
            <circle cx={c.x} cy={c.y} r={r} fill="none" stroke={LINE} strokeWidth="2" />
            {[-45, 45, 135, 225].map((a) => {
                const [x, y] = at(a);
                return (
                    <path
                        key={a}
                        d="M-7 -6 L7 0 L-7 6 z"
                        fill={INK}
                        transform={`translate(${x} ${y}) rotate(${a + 90})`}
                    />
                );
            })}
            {boxes.map((b) => {
                const [x, y] = at(b.a);
                return (
                    <g key={b.a}>
                        <rect
                            x={x - 66}
                            y={y - 30}
                            width="132"
                            height="60"
                            rx="10"
                            fill={PAPER}
                            stroke={INK}
                            strokeWidth="1.5"
                        />
                        <Lines x={x} y={y} lines={b.lines} />
                    </g>
                );
            })}
            {[5, 4, 3, 2, 1, 0].map((layer, i) => (
                <rect
                    key={layer}
                    x={c.x - 30 + (i % 2) * 6}
                    y={c.y - 34 + i * 9}
                    width="54"
                    height="6"
                    rx="2"
                    fill={LAYER_HEX[layer].mid}
                />
            ))}
            <Lines x={c.x + 3} y={c.y + 42} lines={[`ARC v${version}`]} size={13} weight={600} />
        </svg>
    );
}

// One session holding three jobs, then three agents that each own one.
export function ProblemFigure({ agents }: { agents: string[] }) {
    const jobs = ['the interface', 'sound detection', 'the content'];
    const ys = [52, 128, 204];
    const coral = LAYER_HEX[4];
    return (
        <svg
            className="figure"
            viewBox="0 0 480 256"
            role="img"
            aria-label={`Before: one session holds three jobs. After: three agents, ${agents.join(', ')}, each with its own files, notes and history.`}
        >
            <Arrow id="pa" />
            <circle cx="58" cy="128" r="46" fill={tint('var(--actor)', 12)} stroke={INK} strokeWidth="1.5" />
            <Lines x={58} y={128} lines={['one', 'session']} size={14} />
            {ys.map((y, i) => (
                <g key={y}>
                    <path
                        d={['M', 100, 128 + (i - 1) * 14, 'C', 120, 128 + (i - 1) * 20, 112, y, 128, y].join(
                            ' ',
                        )}
                        fill="none"
                        stroke={INK}
                        strokeWidth="1.3"
                    />
                    <Lines x={134} y={y} lines={[jobs[i]]} size={14} weight={400} anchor="start" />
                </g>
            ))}
            <line x1="252" y1="128" x2="286" y2="128" stroke={INK} strokeWidth="1.6" markerEnd="url(#pa)" />
            {agents.map((a, i) => (
                <g key={a}>
                    <rect
                        x="296"
                        y={ys[i] - 28}
                        width="176"
                        height="56"
                        rx="10"
                        fill={tint(coral.mid, 18)}
                        stroke={coral.mid}
                        strokeWidth="1.5"
                    />
                    <Lines
                        x={310}
                        y={ys[i] - 9}
                        lines={[`${a} agent`]}
                        size={15}
                        weight={600}
                        anchor="start"
                        fill={coral.ink}
                    />
                    <Lines
                        x={310}
                        y={ys[i] + 12}
                        lines={['own files, notes, history']}
                        size={12}
                        weight={400}
                        anchor="start"
                        fill={MUTED}
                    />
                </g>
            ))}
        </svg>
    );
}

// The six layers pulled apart, bottom to top, each labelled in its own colour.
export function StackFigure({ layers }: { layers: { layer: number; name: string }[] }) {
    const cx = 140;
    const a = 124;
    const b = 38;
    const step = 54;
    const top = 58;
    const sorted = [...layers].sort((x, y) => y.layer - x.layer);
    return (
        <svg
            className="figure"
            viewBox="0 0 460 400"
            role="img"
            aria-label={`ARC's ${layers.length} layers, from ${sorted.at(-1)?.name} at the bottom to ${sorted[0]?.name} at the top.`}
        >
            {[...sorted].reverse().map((l) => {
                const cy = top + sorted.indexOf(l) * step;
                const { mid, ink } = LAYER_HEX[l.layer];
                return (
                    <g key={l.layer}>
                        <path
                            d={`M${cx - a} ${cy} L${cx} ${cy + b} L${cx + a} ${cy} L${cx + a} ${cy + 8} L${cx} ${cy + b + 8} L${cx - a} ${cy + 8} z`}
                            fill={mid}
                            stroke={INK}
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                        />
                        <path
                            d={`M${cx - a} ${cy} L${cx} ${cy - b} L${cx + a} ${cy} L${cx} ${cy + b} z`}
                            fill={tint(mid, 70)}
                            stroke={INK}
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                        />
                        <line
                            x1={cx + a + 6}
                            y1={cy + 4}
                            x2={cx + a + 30}
                            y2={cy + 4}
                            stroke={ink}
                            strokeWidth="1.2"
                        />
                        <text
                            x={cx + a + 38}
                            y={cy + 4}
                            dominantBaseline="central"
                            fontSize="17"
                            fontFamily="var(--mono)"
                            fill={ink}
                            fontWeight="500"
                        >
                            {l.layer} {l.name}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

// One ritual: the agent in the middle, what it reads or writes around it, the steps numbered.
export function RitualFigure({ arch, ritualId }: { arch: Architecture; ritualId: string }) {
    const ritual = arch.rituals.find((r) => r.id === ritualId);
    if (!ritual) return null;
    const node = (id: string) => arch.nodes.find((n) => n.id === id);
    const ends = ritual.steps.map((s) => s.link.split('>'));
    const centre = 'agent';
    const others = [...new Set(ends.flat())].filter((id) => id !== centre);
    const c = { x: 260, y: 196 };
    const size = (id: string) => ({ hw: Math.max(46, (node(id)?.label ?? id).length * 4.6 + 14), hh: 19 });
    const pos: Record<string, { x: number; y: number }> = { [centre]: c };
    others.forEach((id, i) => {
        const ang = (-90 + (360 / others.length) * i) * (Math.PI / 180);
        pos[id] = { x: c.x + 190 * Math.cos(ang), y: c.y + 150 * Math.sin(ang) };
    });
    const edge = (id: string, ux: number, uy: number) => {
        const { hw, hh } = size(id);
        return Math.min(ux ? hw / Math.abs(ux) : Infinity, uy ? hh / Math.abs(uy) : Infinity) + 6;
    };
    const twoWay = (from: string, to: string) => ends.some(([f, t]) => f === to && t === from);
    const colour = (id: string) => {
        const layer = node(id)?.layer;
        return layer === null || layer === undefined
            ? { mid: 'var(--actor)', ink: 'var(--actor-ink)' }
            : LAYER_HEX[layer];
    };
    return (
        <svg
            className="figure"
            viewBox="0 0 520 390"
            role="img"
            aria-label={`${ritual.name}, step by step, as listed beside the figure.`}
        >
            <Arrow id="ra" />
            {ends.map(([from, to], i) => {
                const [p, q] = [pos[from], pos[to]];
                const len = Math.hypot(q.x - p.x, q.y - p.y);
                const [ux, uy] = [(q.x - p.x) / len, (q.y - p.y) / len];
                const off = twoWay(from, to) ? 13 : 0;
                const [a, z] = [edge(from, ux, uy), edge(to, ux, uy)];
                const x1 = p.x + ux * a - uy * off;
                const y1 = p.y + uy * a + ux * off;
                const x2 = q.x - ux * z - uy * off;
                const y2 = q.y - uy * z + ux * off;
                const [mx, my] = [(x1 + x2) / 2 - uy * off * 1.4, (y1 + y2) / 2 + ux * off * 1.4];
                return (
                    <g key={`${from}-${to}`}>
                        <line
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={INK}
                            strokeWidth="1.4"
                            markerEnd="url(#ra)"
                        />
                        <circle cx={mx} cy={my} r="11" fill={INK} />
                        <text
                            x={mx}
                            y={my}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="12"
                            fontWeight="600"
                            fill={PAPER}
                        >
                            {i + 1}
                        </text>
                    </g>
                );
            })}
            {[centre, ...others].map((id) => {
                const p = pos[id];
                const { mid, ink } = colour(id);
                const { hw, hh } = size(id);
                return (
                    <g key={id}>
                        <rect
                            x={p.x - hw}
                            y={p.y - hh}
                            width={hw * 2}
                            height={hh * 2}
                            rx={id === centre ? hh : 6}
                            fill={tint(mid, 20)}
                            stroke={mid}
                            strokeWidth="1.6"
                        />
                        <Lines
                            x={p.x}
                            y={p.y}
                            lines={[node(id)?.label ?? id]}
                            size={14}
                            weight={600}
                            fill={ink}
                        />
                    </g>
                );
            })}
        </svg>
    );
}

// ARC as a frame of its six layers around the work: checked steps inside, the tools the reader brings
// dashed, the record coming out, and the founder who sets where work stops and reads the record.
export function HarnessFigure({ version }: { version: string }) {
    const w = WHAT_ARC_IS.figure;
    const frame = { x: 24, y: 98, w: 452, h: 230 };
    const stripe = 3.5;
    const steps = [108, 250, 392];
    const row = 160;
    const tools = [120, 250, 380];
    const memory = LAYER_HEX[3];
    return (
        <svg
            className="figure"
            viewBox="0 0 500 470"
            role="img"
            aria-label={`ARC as a frame around the work. ${w.founder} ${w.sets}. Inside, ${w.checked}, with ${w.tools.join(', ')}: ${w.yours}. Out comes ${w.record}: ${w.holds.join(', ')}. Then ${w.founder} ${w.reads}.`}
        >
            <Arrow id="ha" />
            <rect x="175" y="14" width="150" height="40" rx="20" fill={INK} />
            <Lines x={250} y={34} lines={[w.founder]} size={15} fill={PAPER} />
            <line x1="250" y1="58" x2="250" y2="94" stroke={INK} strokeWidth="1.5" markerEnd="url(#ha)" />
            <Lines x={240} y={76} lines={[w.sets]} size={14} weight={400} anchor="end" fill={MUTED} />
            <path
                d="M354 409 H486 V34 H331"
                fill="none"
                stroke={INK}
                strokeWidth="1.4"
                markerEnd="url(#ha)"
            />
            <Lines x={408} y={20} lines={[w.reads]} size={14} weight={400} fill={MUTED} />

            <rect x={frame.x} y={frame.y} width={frame.w} height={frame.h} rx="16" fill={PAPER} />
            {[0, 1, 2, 3, 4, 5].map((layer) => {
                const inset = layer * stripe + 1.3;
                return (
                    <rect
                        key={layer}
                        x={frame.x + inset}
                        y={frame.y + inset}
                        width={frame.w - inset * 2}
                        height={frame.h - inset * 2}
                        rx={16 - layer * 1.5}
                        fill="none"
                        stroke={LAYER_HEX[layer].mid}
                        strokeWidth="2.6"
                    />
                );
            })}
            <rect x="46" y="87" width="92" height="24" rx="6" fill={PAPER} stroke={INK} strokeWidth="1.3" />
            <Lines x={92} y={99} lines={[`ARC v${version}`]} size={13} weight={600} />

            <line x1={steps[0]} y1={row} x2={steps[2]} y2={row} stroke={INK} strokeWidth="1.4" />
            {steps.map((x) => (
                <g key={x}>
                    <rect
                        x={x - 44}
                        y={row - 21}
                        width="88"
                        height="42"
                        rx="8"
                        fill={PAPER}
                        stroke={INK}
                        strokeWidth="1.5"
                    />
                    <Lines x={x} y={row} lines={[w.step]} size={14} />
                </g>
            ))}
            {[0, 1].map((i) => {
                const x = (steps[i] + steps[i + 1]) / 2;
                return (
                    <g key={i} transform={`translate(${x} ${row})`}>
                        <circle r="11" fill={LAYER_HEX[0].mid} stroke={INK} strokeWidth="1.2" />
                        <path
                            d="M-5 0 L-1.5 4 L5 -4"
                            fill="none"
                            stroke={PAPER}
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </g>
                );
            })}
            <Lines x={250} y={202} lines={[w.checked]} size={14} weight={400} fill={MUTED} />

            {tools.map((x, i) => (
                <g key={x}>
                    <rect
                        x={x - 56}
                        y="229"
                        width="112"
                        height="34"
                        rx="17"
                        fill="none"
                        stroke={DASH}
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                    />
                    <Lines x={x} y={246} lines={[w.tools[i]]} size={14} weight={400} />
                </g>
            ))}
            <Lines x={250} y={286} lines={[w.yours]} size={14} weight={400} fill={MUTED} />

            <line x1="250" y1="330" x2="250" y2="358" stroke={INK} strokeWidth="1.5" markerEnd="url(#ha)" />
            {[6, 3].map((d) => (
                <rect
                    key={d}
                    x={150 + d}
                    y={366 - d}
                    width="200"
                    height="86"
                    rx="6"
                    fill={tint(memory.mid, 12)}
                    stroke={memory.mid}
                    strokeWidth="1.2"
                />
            ))}
            <rect
                x="150"
                y="366"
                width="200"
                height="86"
                rx="6"
                fill={tint(memory.mid, 22)}
                stroke={memory.mid}
                strokeWidth="1.5"
            />
            <Lines x={250} y={386} lines={[w.record]} size={15} weight={600} fill={memory.ink} />
            <Lines x={250} y={422} lines={w.holds} size={14} weight={400} />
        </svg>
    );
}

// A session becomes a summary, the reviewer reads it, and writes a scorecard.
export function ReviewerFigure() {
    const flow = [
        { x: 70, lines: ['a finished', 'session'] },
        { x: 230, lines: ['a short', 'summary'] },
        { x: 390, lines: ['the', 'reviewer'] },
    ];
    return (
        <svg
            className="figure"
            viewBox="0 0 460 360"
            role="img"
            aria-label={`A finished session becomes a short summary; the reviewer reads it and writes a scorecard with ${SCORES.length} scores: ${SCORES.map((s) => s.label).join(', ')}.`}
        >
            <Arrow id="va" />
            {flow.map((f, i) => (
                <g key={f.x}>
                    <rect
                        x={f.x - 62}
                        y="18"
                        width="124"
                        height="62"
                        rx={i === 2 ? 31 : 8}
                        fill={i === 2 ? INK : PAPER}
                        stroke={INK}
                        strokeWidth="1.5"
                    />
                    <Lines x={f.x} y={49} lines={f.lines} size={15} fill={i === 2 ? PAPER : INK} />
                    {i < 2 && (
                        <line
                            x1={f.x + 66}
                            y1="49"
                            x2={f.x + 92}
                            y2="49"
                            stroke={INK}
                            strokeWidth="1.5"
                            markerEnd="url(#va)"
                        />
                    )}
                </g>
            ))}
            <path d="M390 84 L390 108" stroke={INK} strokeWidth="1.5" markerEnd="url(#va)" />
            <rect
                x="40"
                y="116"
                width="400"
                height={SCORES.length * 36 + 22}
                rx="10"
                fill={PAPER}
                stroke={INK}
                strokeWidth="1.5"
            />
            {SCORES.map((s, i) => (
                <g key={s.key}>
                    <text x="60" y={146 + i * 36} dominantBaseline="central" fontSize="15" fill={INK}>
                        {s.label}
                    </text>
                    {[0, 1, 2, 3, 4].map((d) => (
                        <circle
                            key={d}
                            cx={300 + d * 26}
                            cy={146 + i * 36}
                            r="8"
                            fill="none"
                            stroke={LINE}
                            strokeWidth="1.6"
                        />
                    ))}
                </g>
            ))}
        </svg>
    );
}

// Every saved conversation as one square, oldest first.
export function ConversationsFigure({ sessions }: { sessions: Session[] }) {
    const sorted = [...sessions].sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id));
    const perRow = 12;
    const size = 26;
    const gap = 8;
    const rows = Math.ceil(sorted.length / perRow);
    const coral = LAYER_HEX[4];
    const kind = (s: Session) => (!s.arc ? 'before' : s.parent ? 'run' : 'with');
    const style = {
        before: { fill: 'none', stroke: DASH, dash: '3 3' },
        with: { fill: MUTED, stroke: MUTED, dash: undefined },
        run: { fill: coral.mid, stroke: coral.mid, dash: undefined },
    };
    const legend = [
        { k: 'before' as const, text: `${sorted.filter((s) => kind(s) === 'before').length} before ARC` },
        { k: 'with' as const, text: `${sorted.filter((s) => kind(s) === 'with').length} with ARC` },
        { k: 'run' as const, text: `${sorted.filter((s) => kind(s) === 'run').length} agent runs` },
    ];
    const width = perRow * (size + gap);
    const height = rows * (size + gap) + 44;
    return (
        <svg
            className="figure"
            viewBox={box(-4, -4, width + 8, height + 8)}
            role="img"
            aria-label={`${sorted.length} saved conversations, oldest first: ${legend.map((l) => l.text).join(', ')}.`}
        >
            {sorted.map((s, i) => {
                const st = style[kind(s)];
                return (
                    <rect
                        key={s.id}
                        x={(i % perRow) * (size + gap)}
                        y={Math.floor(i / perRow) * (size + gap)}
                        width={size}
                        height={size}
                        rx="4"
                        fill={st.fill}
                        stroke={st.stroke}
                        strokeWidth="1.5"
                        strokeDasharray={st.dash}
                    />
                );
            })}
            {legend.map((l, i) => {
                const st = style[l.k];
                const x = i * (width / 3);
                const y = rows * (size + gap) + 20;
                return (
                    <g key={l.k}>
                        <rect
                            x={x}
                            y={y - 8}
                            width="16"
                            height="16"
                            rx="3"
                            fill={st.fill}
                            stroke={st.stroke}
                            strokeWidth="1.5"
                            strokeDasharray={st.dash}
                        />
                        <text x={x + 24} y={y} dominantBaseline="central" fontSize="15" fill={INK}>
                            {l.text}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

// The versions so far on a line, then what comes next, dashed.
export function NextFigure({ marks }: { marks: { date: string; label: string }[] }) {
    const x0 = 24;
    const step = 112;
    const y = 120;
    const endX = x0 + marks.length * step + 60;
    return (
        <svg
            className="figure"
            viewBox={box(0, 0, endX + 20, 230)}
            role="img"
            aria-label={`So far: ${marks.map((m) => `${m.label}, ${m.date}`).join('; ')}. Next: more projects, more reviews, proposals and new versions.`}
        >
            <line x1={x0} y1={y} x2={x0 + (marks.length - 1) * step} y2={y} stroke={INK} strokeWidth="2" />
            <line
                x1={x0 + (marks.length - 1) * step}
                y1={y}
                x2={endX}
                y2={y}
                stroke={INK}
                strokeWidth="2"
                strokeDasharray="6 6"
            />
            {marks.map((m, i) => {
                const x = x0 + i * step;
                const up = i % 2 === 0;
                return (
                    <g key={m.label}>
                        <circle cx={x} cy={y} r="8" fill={INK} />
                        <text
                            x={x}
                            y={up ? y - 46 : y + 34}
                            textAnchor={i === 0 ? 'start' : 'middle'}
                            fontSize="14"
                            fontWeight="600"
                            fill={INK}
                        >
                            {m.label}
                        </text>
                        <text
                            x={x}
                            y={up ? y - 26 : y + 54}
                            textAnchor={i === 0 ? 'start' : 'middle'}
                            fontSize="13"
                            fontFamily="var(--mono)"
                            fill={MUTED}
                        >
                            {m.date}
                        </text>
                    </g>
                );
            })}
            <circle cx={endX} cy={y} r="8" fill={PAPER} stroke={INK} strokeWidth="2" strokeDasharray="3 3" />
            <text x={endX} y={y + 40} textAnchor="end" fontSize="14" fontWeight="600" fill={INK}>
                next
            </text>
        </svg>
    );
}
