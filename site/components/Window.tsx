'use client';

import {
    createContext,
    useContext,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    ViewTransition,
    type ReactNode,
    type RefObject,
} from 'react';
import { useRouter } from 'next/navigation';
import { sectionIn } from '@/lib/toc';

// True inside a window: links to other windows replace this one instead of stacking history.
export const InWindow = createContext(false);
export const useInWindow = () => useContext(InWindow);

// The element that opened the first window; a window opened from inside a window keeps it.
let opener: HTMLElement | null = null;

// Under the notebook preview the @modal slot's layout keeps one sheet mounted (WindowSheet), so
// moving from one text to another changes only what is written on it.
type Sheet = { show: (label: string | null) => void; body: RefObject<HTMLDivElement | null> };
const SheetContext = createContext<Sheet | null>(null);

// A long text opened over the page (D-015). It has its own address (an intercepted route), scrolls
// inside itself, and closes with its button, Escape or a click outside, back to where the reader was.
export default function Window({ label, children }: { label: string; children: ReactNode }) {
    const sheet = useContext(SheetContext);
    return sheet ? (
        <SheetText label={label} sheet={sheet}>
            {children}
        </SheetText>
    ) : (
        <PlainWindow label={label}>{children}</PlainWindow>
    );
}

function PlainWindow({ label, children }: { label: string; children: ReactNode }) {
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
        const target =
            location.hash &&
            body.current &&
            sectionIn(body.current, decodeURIComponent(location.hash.slice(1)));
        if (target) {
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

// What one text puts on the sheet: its label, and itself, starting at the top before it is painted.
function SheetText({ label, sheet, children }: { label: string; sheet: Sheet; children: ReactNode }) {
    const { show, body } = sheet;
    useLayoutEffect(() => {
        show(label);
        body.current?.scrollTo({ top: 0 });
        return () => show(null);
    }, [label, show, body]);

    useEffect(() => {
        const target =
            location.hash &&
            body.current &&
            sectionIn(body.current, decodeURIComponent(location.hash.slice(1)));
        if (target) {
            target.querySelector('details')?.setAttribute('open', '');
            target.scrollIntoView({ block: 'start' });
        }
    }, [label, body]);

    return <InWindow.Provider value={true}>{children}</InWindow.Provider>;
}

// The sheet itself, kept across texts. Opening and closing keep their motion (notebook-paper.css);
// a new text on an open sheet is a view transition of the text alone (.sheet-text), so the
// backdrop, the stack and the frame stay still and the old text stays until the new one is ready.
export function WindowSheet({ children }: { children: ReactNode }) {
    const router = useRouter();
    const dialog = useRef<HTMLDialogElement>(null);
    const body = useRef<HTMLDivElement>(null);
    const [label, setLabel] = useState<string | null>(null);
    const [closing, setClosing] = useState(false);
    const sheet = useMemo(() => ({ show: setLabel, body }), []);
    if (closing && label === null) setClosing(false);

    useLayoutEffect(() => {
        const d = dialog.current;
        if (!d) return;
        const html = document.documentElement;
        if (label === null) {
            if (!d.open) return;
            d.close();
            html.classList.remove('window-open');
            html.style.removeProperty('view-transition-name');
            const back = opener;
            if (back) setTimeout(() => back.isConnected && back.focus({ preventScroll: true }));
        } else if (!d.open) {
            const active = document.activeElement;
            if (active instanceof HTMLElement && active !== document.body && !active.closest('dialog'))
                opener = active;
            d.showModal();
            html.classList.add('window-open');
            // The browser's own default, written out: left empty, React drops the page from the
            // transition, and the dialog (in the top layer) then goes unpainted while it runs.
            html.style.viewTransitionName = 'root';
        } else {
            d.toggleAttribute('data-turned');
            // The link that brought this text left with the old one.
            if (!d.contains(document.activeElement))
                d.querySelector<HTMLElement>('.window-close')?.focus({ preventScroll: true });
        }
    }, [label]);

    // Going back removes the text at once, so the sheet's exit runs first.
    useEffect(() => {
        const d = dialog.current;
        if (!closing || !d) return;
        const exits = d.getAnimations({ subtree: true }).filter((a) => a instanceof CSSTransition);
        void Promise.allSettled(exits.map((a) => a.finished)).then(() => router.back());
    }, [closing, router]);

    const close = () => {
        if (matchMedia('(prefers-reduced-motion: no-preference)').matches) setClosing(true);
        else router.back();
    };

    return (
        <dialog
            ref={dialog}
            className={closing ? 'window closing' : 'window'}
            aria-label={label ?? undefined}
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
                <ViewTransition default="none" update={label && !closing ? 'sheet-text' : 'none'}>
                    <div className="window-body" ref={body}>
                        <SheetContext.Provider value={sheet}>{children}</SheetContext.Provider>
                    </div>
                </ViewTransition>
            </div>
        </dialog>
    );
}
