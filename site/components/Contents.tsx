'use client';

import { useEffect, useRef, useState } from 'react';
import { layerOfHeading, layerStyle } from '@/lib/site';
import { sectionIn } from '@/lib/toc';

// The contents list of a long text. Moves inside the window or the page without adding history.
export default function Contents({ items }: { items: { id: string; text: string }[] }) {
    const [wide, setWide] = useState(true);
    useEffect(() => {
        const media = matchMedia('(min-width: 861px)');
        const update = () => setWide(media.matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);

    // Sections are looked up inside this reader: the page under a window can hold the same ids.
    const list = useRef<HTMLDetailsElement>(null);
    const section = (id: string) => sectionIn<HTMLElement>(list.current?.closest('.reader') ?? document, id);

    // Under the notebook preview only: the section in view is the last heading above a line a
    // quarter of the way down.
    const [here, setHere] = useState<string | null>(null);
    useEffect(() => {
        const box = list.current;
        if (!box || !document.documentElement.classList.contains('notebook')) return;
        const root = box.closest<HTMLElement>('.window-body');
        const scope = box.closest('.reader') ?? document;
        const targets = items.flatMap((h) => sectionIn<HTMLElement>(scope, h.id) ?? []);
        const update = () => {
            const line = root ? root.getBoundingClientRect().top + root.clientHeight / 4 : innerHeight / 4;
            setHere(targets.findLast((t) => t.getBoundingClientRect().top < line)?.id ?? null);
        };
        const scroller = root ?? window;
        scroller.addEventListener('scroll', update, { passive: true });
        update();
        return () => scroller.removeEventListener('scroll', update);
    }, [items]);

    return (
        <details ref={list} className="contents" open={wide}>
            <summary>Contents</summary>
            <nav aria-label="Contents">
                <ol>
                    {items.map((h) => (
                        <li
                            key={h.id}
                            className={layerOfHeading(h.text) === null ? undefined : 'layer-item'}
                            style={layerStyle(layerOfHeading(h.text))}
                        >
                            <a
                                href={`#${h.id}`}
                                aria-current={here === h.id ? 'location' : undefined}
                                onClick={(e) => {
                                    const target = section(h.id);
                                    if (!target) return;
                                    e.preventDefault();
                                    target.scrollIntoView({ block: 'start' });
                                    target.setAttribute('tabindex', '-1');
                                    target.focus({ preventScroll: true });
                                }}
                            >
                                {h.text}
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
        </details>
    );
}
