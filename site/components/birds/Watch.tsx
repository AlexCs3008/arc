'use client';

import { useEffect, useRef } from 'react';

// Paints a resident bird on once it has been in view for a moment, once per page load. Until then it
// waits unseen; without this script, or with reduced motion, it is simply there (notebook-birds.css).
export default function Watch() {
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const bird = ref.current?.parentElement;
        const drawing = bird?.querySelector('.bird');
        if (!bird || !drawing) return;
        bird.dataset.paint = 'wait';
        let timer = 0;
        const seen = new IntersectionObserver(
            ([e]) => {
                clearTimeout(timer);
                if (!e.isIntersecting) return;
                timer = window.setTimeout(() => {
                    bird.dataset.paint = 'go';
                    seen.disconnect();
                }, 300);
            },
            { threshold: 0.6 },
        );
        seen.observe(drawing);
        return () => {
            seen.disconnect();
            clearTimeout(timer);
        };
    }, []);

    return <span ref={ref} hidden />;
}
