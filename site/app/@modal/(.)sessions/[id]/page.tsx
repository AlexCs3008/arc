import Window from '@/components/Window';
import SessionReader, { sessionLabel } from '@/components/SessionReader';
import { evidence } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return evidence().sessions.map((s) => ({ id: s.id }));
}

export default async function SessionWindow({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <Window label={sessionLabel(id)}>
            <SessionReader id={id} />
        </Window>
    );
}
