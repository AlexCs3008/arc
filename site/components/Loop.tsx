'use client';

import { useEffect, useState, type CSSProperties } from 'react';

export interface LoopNode {
    id: string;
    x: number;
    y: number;
    tint: string;
}

export interface LoopMessage {
    from: string;
    to: string;
    text: string;
}

// Who talks to whom: one message at a time leaves its sender as a bubble and comes to rest by
// its receiver. The bubbles move by themselves; NEXT moves them by hand, and is the only way
// under reduced motion. Every message is also in a list a screen reader can read.
export default function Loop({ nodes, messages }: { nodes: LoopNode[]; messages: LoopMessage[] }) {
    const [step, setStep] = useState(0);
    const [held, setHeld] = useState(false);

    useEffect(() => {
        if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setInterval(() => setStep((n) => (n + 1) % messages.length), 3800);
        return () => clearInterval(timer);
    }, [held, messages.length]);

    const at = (id: string) => nodes.find((n) => n.id === id) ?? nodes[0];
    const message = messages[step];
    const from = at(message.from);
    const to = at(message.to);
    // The bubble rests short of its receiver; the styles keep it inside the stage.
    const rest = { x: from.x + (to.x - from.x) * 0.72, y: from.y + (to.y - from.y) * 0.72 };
    const path = {
        '--x0': `${from.x}%`,
        '--y0': `${from.y}%`,
        '--x1': `${rest.x}%`,
        '--y1': `${rest.y}%`,
        '--c': from.tint,
    } as CSSProperties;

    return (
        <div className="loop" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
            <div className="loop-stage" aria-hidden="true">
                <svg className="loop-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {nodes.slice(1).map((n) => {
                        const hub = n.id === 'manager' ? nodes[0] : nodes[1];
                        return <line key={n.id} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} />;
                    })}
                    <line className="live" key={step} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
                </svg>
                {nodes.map((n) => (
                    <div
                        key={n.id}
                        className={
                            n.id === message.from
                                ? 'loop-node from'
                                : n.id === message.to
                                  ? 'loop-node to'
                                  : 'loop-node'
                        }
                        style={{ left: `${n.x}%`, top: `${n.y}%`, '--c': n.tint } as CSSProperties}
                    >
                        <b className={n.id === 'founder' ? 'display star' : 'display'}>
                            {n.id === 'founder' ? '' : n.id[0]}
                        </b>
                        <span className="caps">{n.id}</span>
                    </div>
                ))}
                <div className="loop-bubble" key={step} style={path}>
                    <span className="caps">
                        {message.from} &rarr; {message.to}
                    </span>
                    <p>{message.text}</p>
                </div>
            </div>
            <button
                type="button"
                className="loop-next display"
                onClick={() => {
                    setHeld(true);
                    setStep((n) => (n + 1) % messages.length);
                }}
            >
                Next &rarr;
            </button>
            <ol className="visually-hidden">
                {messages.map((m) => (
                    <li key={m.from + m.to + m.text} data-from={m.from} data-to={m.to}>
                        From {m.from} to {m.to}: {m.text}
                    </li>
                ))}
            </ol>
        </div>
    );
}
