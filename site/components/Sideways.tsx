'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// A strip wider than the screen: it scrolls sideways, shows a shadow at the hidden edge, and
// says in words that there is more.
export default function Sideways({ label, children }: { label: string; children: ReactNode }) {
    const track = useRef<HTMLDivElement>(null);
    const [more, setMore] = useState(false);

    useEffect(() => {
        const el = track.current;
        if (!el) return;
        const measure = () => setMore(el.scrollWidth > el.clientWidth + 1);
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        measure();
        return () => observer.disconnect();
    }, []);

    return (
        <div className="sideways">
            <div
                ref={track}
                className="sideways-track"
                role={more ? 'region' : undefined}
                aria-label={more ? label : undefined}
                tabIndex={more ? 0 : undefined}
            >
                {children}
            </div>
            {more && <p className="sideways-hint">More to the right: scroll or swipe sideways.</p>}
        </div>
    );
}
