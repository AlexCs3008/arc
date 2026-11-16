import type { Metadata } from 'next';
import Link from 'next/link';
import { currentVersion, productName, versionPath, versionsOf } from '@/lib/content';

export const metadata: Metadata = {
    title: 'The reviewer',
    description:
        'The session reviewer: a model that scores a finished working session, to learn whether ARC helps.',
};

// The reviewer's own statement of why it exists, quoted from its current text.
function purpose(text: string): string {
    const flat = text.replace(/\s+/g, ' ');
    return flat.match(/The purpose is[^.]*\./)?.[0] ?? '';
}

export default function ReviewerPage() {
    const current = currentVersion('reviewer');
    const all = [...versionsOf('reviewer')].reverse();
    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">
                    {productName.reviewer} · v{current.version}
                </p>
                <h1>How a session is checked.</h1>
                <p className="lede">
                    After a working session, a second model reads a summary of it and scores how the work
                    went. The scores are stored, so sessions can be compared over months.
                </p>
            </header>
            <section className="block">
                <h2>In its own words</h2>
                <blockquote className="quote">{purpose(current.text)}</blockquote>
            </section>
            <section className="block">
                <h2>Every version</h2>
                <div className="cards">
                    {all.map((v) => (
                        <Link key={v.version} className="card" href={versionPath(v)}>
                            <p className="eyebrow">
                                v{v.version} · {v.date}
                                {v.current ? ' · current' : ''}
                            </p>
                            <h3>{v.title}</h3>
                            <p>Read the full text</p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
