import type { Metadata } from 'next';
import Link from 'next/link';
import { findProposal, productName, versionPath, versionsOf, type Product } from '@/lib/content';

export const metadata: Metadata = { title: 'History' };

const lanes: { product: Product; about: string }[] = [
    { product: 'arc', about: 'The text of ARC itself.' },
    {
        product: 'reviewer',
        about: 'The session reviewer, part of ARC: it scores a working session and says what to change.',
    },
];

export default function History() {
    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">History</p>
                <h1>Every version, and why it exists.</h1>
                <p className="lede">
                    ARC changes through proposals: something observed, the change, the effect expected, and
                    later the effect measured. Oldest first.
                </p>
            </header>
            <div className="lanes">
                {lanes.map(({ product, about }) => (
                    <section key={product} aria-labelledby={`lane-${product}`}>
                        <h2 id={`lane-${product}`} className="eyebrow" style={{ marginBottom: 6 }}>
                            {productName[product]}
                        </h2>
                        <p style={{ color: 'var(--muted)', margin: '0 0 28px' }}>{about}</p>
                        <ol className="timeline">
                            {versionsOf(product).map((v) => (
                                <li key={v.version}>
                                    <p className="eyebrow">
                                        v{v.version} · {v.date}
                                    </p>
                                    <h3>
                                        <Link href={versionPath(v)}>{v.title}</Link>
                                    </h3>
                                    {v.proposals.length > 0 ? (
                                        <ul>
                                            {v.proposals.map((id) => (
                                                <li key={id}>
                                                    <Link href={`/proposals/${id}`}>
                                                        {id}: {findProposal(id)?.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p>No proposals; written before the proposal process.</p>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </section>
                ))}
            </div>
        </div>
    );
}
