import type { Metadata } from 'next';
import { ProposalReader } from '@/components/Reader';
import { allProposals, findProposal } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return allProposals().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const p = findProposal(id);
    return { title: `${id}: ${p?.title ?? ''}`, description: p?.statusText };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <article className="wrap">
            <ProposalReader id={id} />
        </article>
    );
}
