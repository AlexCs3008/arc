import Link from 'next/link';
import { notFound } from 'next/navigation';
import Markdown from '@/components/Markdown';
import Diff from '@/components/Diff';
import { findProposal, findVersion, productName, versionPath, versionsOf, type Product } from '@/lib/content';

export default function VersionPage({ product, version }: { product: Product; version: string }) {
    const v = findVersion(product, version);
    if (!v) notFound();
    const all = versionsOf(product);
    const before = all[all.indexOf(v) - 1];
    return (
        <article className="wrap">
            <header className="page-head">
                <p className="eyebrow">
                    {productName[product]} · v{v.version}
                    {v.date ? ` · ${v.date}` : ''}
                    {v.current ? ' · current' : ''}
                </p>
                <h1>{v.title ?? `${productName[product]} v${v.version}`}</h1>
                <nav className="meta-row" aria-label="Versions">
                    {all.map((x) => (
                        <Link
                            key={x.version}
                            href={versionPath(x)}
                            className={`pill${x.version === v.version ? ' on' : ''}`}
                            aria-current={x.version === v.version ? 'page' : undefined}
                        >
                            v{x.version}
                        </Link>
                    ))}
                </nav>
            </header>
            {v.notes && (
                <section className="block">
                    <h2>Why this version</h2>
                    <Markdown>{v.notes}</Markdown>
                </section>
            )}
            {v.proposals.length > 0 && (
                <section className="block">
                    <h2>Proposals applied</h2>
                    <ul className="prose">
                        {v.proposals.map((id) => (
                            <li key={id}>
                                <Link href={`/proposals/${id}`}>
                                    {id}: {findProposal(id)?.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            {v.diff && before && (
                <section className="block" id="changes">
                    <h2>What changed</h2>
                    <Diff diff={v.diff} from={before.version} />
                </section>
            )}
            <section className="block" id="full-text">
                <h2>Full text</h2>
                <Markdown>{v.text}</Markdown>
            </section>
        </article>
    );
}
