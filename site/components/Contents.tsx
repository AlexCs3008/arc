'use client';

import { useEffect, useState } from 'react';
import { layerOfHeading, layerStyle } from '@/lib/site';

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

    return (
        <details className="contents" open={wide}>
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
                                onClick={(e) => {
                                    const target = document.getElementById(h.id);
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
