import Window from '@/components/Window';
import { ProposalReader, proposalLabel } from '@/components/Reader';
import { allProposals } from '@/lib/content';

export const dynamicParams = false;

export function generateStaticParams() {
    return allProposals().map((p) => ({ id: p.id }));
}

export default async function ProposalWindow({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <Window label={proposalLabel(id)}>
            <ProposalReader id={id} />
        </Window>
    );
}
