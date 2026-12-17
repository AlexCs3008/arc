// A resident bird: one ink bird that lives on a page, painted on when it first comes into view,
// then still. Pages load this module through components/birds/InkBird.tsx, and with it the birds' stylesheet and the small script that paints.
// Each bird's strokes are a module of their own, so a page carries only the birds it shows.
import '@/app/notebook-birds.css';
import type { Drawing } from './ink/types';
import { frame, PaintedBird, PencilLine, timing, type Css } from './paint';
import Watch from './Watch';

// Each bird in the ink of the layer its plumage agrees with.
const BIRDS = {
    owl: { ink: 'var(--l5-ink)', load: async () => (await import('./ink/owl')).OWL },
    heron: { ink: 'var(--l2-ink)', load: async () => (await import('./ink/heron')).HERON },
    stork: { ink: 'var(--l4-ink)', load: async () => (await import('./ink/stork')).STORK },
    quetzal: { ink: 'var(--l1-ink)', load: async () => (await import('./ink/quetzal')).QUETZAL },
    kingfisher: { ink: 'var(--l0-ink)', load: async () => (await import('./ink/kingfisher')).KINGFISHER },
} satisfies Record<string, { ink: string; load: () => Promise<Drawing> }>;

export type ResidentBird = keyof typeof BIRDS;

// `place` names where it lives, for the CSS that puts it there (notebook-birds.css); `line` stands
// it on a pencil line of its own, for a perch on bare paper.
export async function Resident({ bird, place, line }: { bird: ResidentBird; place: string; line?: boolean }) {
    const d = await BIRDS[bird].load();
    const style: Css = { ...frame(d), '--end': `${timing(d).end}ms` };
    return (
        <div className="resident" data-place={place} data-bird={bird} aria-hidden="true" style={style}>
            {line && <PencilLine className="res-line paint-line" />}
            <PaintedBird drawing={d} ink={BIRDS[bird].ink} id={place} />
            <Watch />
        </div>
    );
}
