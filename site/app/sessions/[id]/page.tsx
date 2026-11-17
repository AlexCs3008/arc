import type { Metadata } from 'next';
import SessionReader from '@/components/SessionReader';
import { evidence } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return evidence().sessions.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    return { title: `Conversation ${id}`, description: 'The numbers of one saved RingoStar conversation.' };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <article className="wrap">
            <SessionReader id={id} />
        </article>
    );
}
