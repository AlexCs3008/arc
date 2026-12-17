'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

// The home page as a tour (D-015). Without scripts, or with reduced motion, the screens are a plain
// page read from top to bottom; otherwise they sit side by side and move with the buttons, the
// arrow keys or a swipe (the track scrolls sideways and snaps to each screen).
export default function Tour({ titles, children }: { titles: string[]; children: ReactNode }) {
    const track = useRef<HTMLDivElement>(null);
    const [on, setOn] = useState(false);
    const [index, setIndex] = useState(0);

    const go = useCallback(
        (i: number) => {
            const el = track.current;
            if (!el) return;
            const to = Math.max(0, Math.min(titles.length - 1, i));
            el.scrollTo({ left: to * el.clientWidth });
        },
        [titles.length],
    );

    useEffect(() => {
        const media = matchMedia('(prefers-reduced-motion: no-preference)');
        const update = () => setOn(media.matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        const el = track.current;
        if (!on || !el) return;
        const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
        const onKey = (e: KeyboardEvent) => {
            if (e.altKey || e.metaKey || e.ctrlKey || document.querySelector('dialog[open]')) return;
            if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select')) return;
            const now = Math.round(el.scrollLeft / el.clientWidth);
            if (e.key === 'ArrowRight') go(now + 1);
            else if (e.key === 'ArrowLeft') go(now - 1);
            else return;
            e.preventDefault();
        };
        el.addEventListener('scroll', onScroll, { passive: true });
        document.addEventListener('keydown', onKey);
        return () => {
            el.removeEventListener('scroll', onScroll);
            document.removeEventListener('keydown', onKey);
        };
    }, [on, go]);

    // The track is as tall as the screen in view, so a short screen leaves no empty space below it.
    useEffect(() => {
        const el = track.current;
        const screen = el?.children[index];
        if (!on || !el || !(screen instanceof HTMLElement)) {
            if (el) el.style.height = '';
            return;
        }
        // A swipe, a key or a button from further down the page lands on the next screen's heading.
        const top = el.getBoundingClientRect().top;
        if (top < 0) window.scrollBy({ top: top - 8 });
        const fit = () => (el.style.height = `${screen.offsetHeight}px`);
        const observer = new ResizeObserver(fit);
        observer.observe(screen);
        fit();
        return () => observer.disconnect();
    }, [on, index]);

    return (
        <div className={`tour${on ? ' on' : ''}`}>
            <div ref={track} className="tour-track">
                {children}
            </div>
            {on && (
                <nav className="tour-bar" aria-label="Tour">
                    <div className="wrap tour-bar-row">
                        <button
                            type="button"
                            className="button secondary"
                            aria-label="Back"
                            onClick={() => go(index - 1)}
                            disabled={index === 0}
                        >
                            <span aria-hidden="true">&larr;</span> <span className="back-word">Back</span>
                        </button>
                        <div className="tour-dots">
                            {titles.map((t, i) => (
                                <button
                                    key={t}
                                    type="button"
                                    className={`tour-dot${i === index ? ' on' : ''}`}
                                    aria-label={`${i + 1}: ${t}`}
                                    aria-current={i === index ? 'step' : undefined}
                                    onClick={() => go(i)}
                                />
                            ))}
                            <span className="tour-where" aria-live="polite">
                                {index + 1} / {titles.length}
                                <span className="visually-hidden">: {titles[index]}</span>
                            </span>
                        </div>
                        <button
                            type="button"
                            className="button"
                            onClick={() => go(index + 1)}
                            disabled={index === titles.length - 1}
                        >
                            Next <span aria-hidden="true">&rarr;</span>
                        </button>
                    </div>
                </nav>
            )}
        </div>
    );
}
