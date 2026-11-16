import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from '@/components/Markdown';
import { allProposals, findProposal, productName, versionPath, type Product } from '@/lib/content';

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
    const p = findProposal(id);
    if (!p) notFound();
    return (
        <article className="wrap">
            <header className="page-head">
                <p className="eyebrow">
                    Proposal {p.id} · {p.date}
                </p>
                <h1>{p.title}</h1>
                <div className="meta-row">
                    <span className="pill on">{p.status}</span>
                    {p.appliedIn && (
                        <Link className="pill" href={versionPath(p.appliedIn)}>
                            {productName[p.appliedIn.product as Product]} v{p.appliedIn.version}
                        </Link>
                    )}
                </div>
                <p className="lede" style={{ marginTop: 18 }}>
                    {p.statusText}
                </p>
            </header>
            {p.fields.map((f) => (
                <section className="block" key={f.label}>
                    <h2>{f.label}</h2>
                    <Markdown>{f.text}</Markdown>
                </section>
            ))}
        </article>
    );
}
