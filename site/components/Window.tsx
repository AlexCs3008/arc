'use client';

import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';

// True inside a window: links to other windows replace this one instead of stacking history.
export const InWindow = createContext(false);
export const useInWindow = () => useContext(InWindow);

// The element that opened the first window; a window opened from inside a window keeps it.
let opener: HTMLElement | null = null;

// A long text opened over the page (D-015). It has its own address (an intercepted route), scrolls
// inside itself, and closes with its button, Escape or a click outside, back to where the reader was.
export default function Window({ label, children }: { label: string; children: ReactNode }) {
    const router = useRouter();
    const dialog = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const d = dialog.current;
        if (!d) return;
        if (!d.open) {
            const active = document.activeElement;
            if (active instanceof HTMLElement && active !== document.body && !active.closest('dialog'))
                opener = active;
            d.showModal();
        }
        document.documentElement.classList.add('window-open');
        return () => {
            document.documentElement.classList.remove('window-open');
            const back = opener;
            // After the dialog leaves the page, so the page is no longer inert.
            if (back) setTimeout(() => back.isConnected && back.focus({ preventScroll: true }));
        };
    }, []);

    // A new text in the same window starts at its top, or at the section its address names.
    useEffect(() => {
        const target = location.hash
            ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
            : null;
        if (target && body.current?.contains(target)) {
            target.querySelector('details')?.setAttribute('open', '');
            target.scrollIntoView({ block: 'start' });
        } else body.current?.scrollTo({ top: 0 });
    }, [label]);

    const close = () => router.back();

    return (
        <dialog
            ref={dialog}
            className="window"
            aria-label={label}
            onCancel={(e) => {
                e.preventDefault();
                close();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) close();
            }}
        >
            <div className="window-frame">
                <div className="window-bar">
                    <p className="eyebrow">{label}</p>
                    <button type="button" className="window-close" onClick={close}>
                        Close <kbd>Esc</kbd>
                    </button>
                </div>
                <div className="window-body" ref={body}>
                    <InWindow.Provider value={true}>{children}</InWindow.Provider>
                </div>
            </div>
        </dialog>
    );
}
