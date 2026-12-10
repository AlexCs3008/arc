'use client';

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface DeckSlide {
    id: string;
    name: string;
    sub: string;
    tint: string;
    type: string;
    ink: string;
    children: ReactNode;
}

// Slides side by side in the browser's own sideways scroll, one per screen. The foot shows
// where you are and moves you; keys, the wheel and a swipe each move one slide.
export default function Deck({ label, slides }: { label: string; slides: DeckSlide[] }) {
    const track = useRef<HTMLDivElement>(null);
    const lock = useRef(0);
    const [at, setAt] = useState(0);
    const [live, setLive] = useState(false);

    const go = useCallback(
        (i: number) => {
            const el = track.current;
            if (!el || i < 0 || i >= slides.length) return;
            const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
            el.scrollTo({ left: i * el.clientWidth, behavior: calm ? 'instant' : 'smooth' });
        },
        [slides.length],
    );

    useEffect(() => {
        const el = track.current;
        if (!el) return;
        const sections = [...el.children];
        const wanted = sections.findIndex((s) => `#${s.id}` === location.hash);
        if (wanted > 0) el.scrollTo({ left: wanted * el.clientWidth, behavior: 'instant' });
        const observer = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    if (!e.isIntersecting) continue;
                    const i = sections.indexOf(e.target);
                    setAt(i);
                    history.replaceState(null, '', i ? `#${e.target.id}` : location.pathname);
                }
            },
            { root: el, threshold: 0.6 },
        );
        sections.forEach((s) => observer.observe(s));
        setLive(true);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
            const to =
                e.key === 'ArrowRight'
                    ? at + 1
                    : e.key === 'ArrowLeft'
                      ? at - 1
                      : e.key === 'Home'
                        ? 0
                        : e.key === 'End'
                          ? slides.length - 1
                          : /^[1-9]$/.test(e.key)
                            ? Number(e.key) - 1
                            : null;
            if (to === null) return;
            e.preventDefault();
            go(to);
        };
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 18) return;
            if (Date.now() < lock.current) return;
            lock.current = Date.now() + 700;
            go(at + Math.sign(e.deltaY));
        };
        addEventListener('keydown', onKey);
        addEventListener('wheel', onWheel, { passive: true });
        return () => {
            removeEventListener('keydown', onKey);
            removeEventListener('wheel', onWheel);
        };
    }, [at, go, slides.length]);

    const now = slides[at];
    return (
        <div
            className="deck"
            role="region"
            aria-roledescription="carousel"
            aria-label={label}
            data-live={live ? '' : undefined}
            style={{ '--tint': now.tint, '--tint-type': now.type, '--tint-ink': now.ink } as CSSProperties}
        >
            <div className="deck-track" ref={track}>
                {slides.map((s, i) => (
                    <section
                        key={s.id}
                        id={s.id}
                        className={i === at ? 'deck-slide on' : 'deck-slide'}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${s.name}, ${i + 1} of ${slides.length}`}
                        inert={live && i !== at}
                    >
                        {s.children}
                    </section>
                ))}
            </div>
            <div className="deck-progress" style={{ width: `${((at + 1) / slides.length) * 100}%` }} />
            <div className="deck-foot">
                <div className="deck-now">
                    <span className="deck-block display" aria-hidden="true">
                        {at + 1}
                    </span>
                    <span>
                        <span className="deck-name display">{now.name}</span>
                        <span className="deck-sub caps">{now.sub}</span>
                    </span>
                </div>
                <div className="deck-chips">
                    {slides.map((s, i) => (
                        <button
                            key={s.id}
                            type="button"
                            className="display"
                            aria-label={s.name}
                            aria-current={i === at ? 'true' : undefined}
                            onClick={() => go(i)}
                        >
                            {i + 1}
                        </button>
                    ))}
                    <span className="deck-hint caps" aria-hidden="true">
                        &larr; &rarr; choose &nbsp;&middot;&nbsp; {1}&ndash;{slides.length}
                    </span>
                </div>
            </div>
            <div className="deck-countin display" aria-hidden="true">
                {[1, 2, 3, 4].map((beat) => (
                    <span key={beat}>{beat}</span>
                ))}
            </div>
        </div>
    );
}
