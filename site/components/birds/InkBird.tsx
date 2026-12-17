import type { ResidentBird } from './Resident';

// A resident ink bird of a page. Loaded on its own, so a page holds only the strokes of the birds
// it shows. Server only.
export default async function InkBird(props: { bird: ResidentBird; place: string; line?: boolean }) {
    const { Resident } = await import('./Resident');
    return <Resident {...props} />;
}
