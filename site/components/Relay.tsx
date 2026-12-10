'use client';

import { useEffect, useState, type CSSProperties } from 'react';

export interface RelayStep {
    mark: string;
    name: string;
    did: string;
    tint: string;
    star?: boolean;
}

// A list of who did what, one step lit at a time. The light moves on by itself, and stays
// where the pointer or the keyboard puts it.
export default function Relay({ steps }: { steps: RelayStep[] }) {
    const [lit, setLit] = useState(0);
    const [held, setHeld] = useState(false);

    useEffect(() => {
        if (held || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setInterval(() => setLit((n) => (n + 1) % steps.length), 1700);
        return () => clearInterval(timer);
    }, [held, steps.length]);

    const hold = (i: number) => {
        setLit(i);
        setHeld(true);
    };
    return (
        <div className="relay-box" onMouseLeave={() => setHeld(false)}>
            <ol className="relay">
                {steps.map((s, i) => (
                    <li
                        key={s.name}
                        className={i === lit ? 'lit' : undefined}
                        style={{ '--c': s.tint } as CSSProperties}
                        tabIndex={0}
                        onMouseEnter={() => hold(i)}
                        onFocus={() => hold(i)}
                        onBlur={() => setHeld(false)}
                    >
                        <b className={s.star ? 'display star' : 'display'} aria-hidden="true">
                            {s.mark}
                        </b>
                        <span>
                            <span className="relay-name display">{s.name}</span>
                            <span className="relay-did">{s.did}</span>
                        </span>
                    </li>
                ))}
            </ol>
            <p className="relay-now" aria-hidden="true">
                {steps[lit].did}
            </p>
        </div>
    );
}
