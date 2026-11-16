import type { Metadata } from 'next';
import Link from 'next/link';
import Markdown from '@/components/Markdown';
import Sideways from '@/components/Sideways';
import { allProposals, productName, versionPath, versionsOf, type Product } from '@/lib/content';
import { FIELDS, field, stopId, walk, type Stop } from '@/lib/history';

export const metadata: Metadata = {
    title: 'History',
    description: 'Every version of ARC and of its session reviewer, after the proposals that made it.',
};

const LANES: { product: Product; about: string }[] = [
    { product: 'arc', about: 'The text of ARC' },
    { product: 'reviewer', about: 'Scores a working session; part of ARC' },
];

const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

function Overview({ stops }: { stops: Stop[] }) {
    const dates = [...new Set(stops.map((s) => s.date))].sort();
    const laneOf = (s: Stop) =>
        s.kind === 'version' ? s.version.product : (s.proposal.appliedIn?.product ?? 'arc');
    return (
        <nav className="overview" aria-label="Timeline overview">
            <Sideways label="Timeline overview">
                <div
                    className="overview-grid"
                    style={{ gridTemplateColumns: `9rem repeat(${dates.length}, 1fr)` }}
                >
                    <span />
                    {dates.map((d, i) => (
                        <span key={d} className="overview-date">
                            {d}
                            {i > 0 && days(dates[i - 1], d) > 1 && (
                                <span className="overview-gap"> · {days(dates[i - 1], d)} days later</span>
                            )}
                        </span>
                    ))}
                    {LANES.map(({ product, about }) => (
                        <div key={product} className="overview-lane" style={{ display: 'contents' }}>
                            <span className="overview-name">
                                {productName[product]}
                                <span>{about}</span>
                            </span>
                            {dates.map((d) => (
                                <span key={d} className="overview-cell">
                                    {stops
                                        .filter((s) => s.date === d && laneOf(s) === product)
                                        .map((s) => (
                                            <a
                                                key={s.id}
                                                href={`#${stopId(s)}`}
                                                className={`mark ${s.kind}`}
                                                title={s.kind === 'version' ? `v${s.version.version}` : s.id}
                                            >
                                                {s.kind === 'version' ? `v${s.version.version}` : s.id}
                                            </a>
                                        ))}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </Sideways>
        </nav>
    );
}

function VersionStop({ stop }: { stop: Extract<Stop, { kind: 'version' }> }) {
    const v = stop.version;
    const path = versionPath(v);
    return (
        <li
            className="stop version"
            id={stopId(stop)}
            data-stop="version"
            data-id={`${v.product}-${v.version}`}
        >
            <p className="eyebrow">
                {productName[v.product as Product]} · v{v.version} · {v.date}
            </p>
            <h2>
                <Link href={path} scroll={false}>
                    {v.title}
                </Link>
            </h2>
            {v.notes && <Markdown>{v.notes}</Markdown>}
            <p className="stop-links">
                {v.diff && stop.previous ? (
                    <Link href={`${path}#changes`} scroll={false}>
                        What changed from v{stop.previous.version}: {v.diff.added} lines added,{' '}
                        {v.diff.removed} removed
                    </Link>
                ) : (
                    <span className="muted">The first version: nothing to compare.</span>
                )}
                <Link href={path} scroll={false}>
                    Read the full text
                </Link>
            </p>
        </li>
    );
}

function ProposalStop({ stop }: { stop: Extract<Stop, { kind: 'proposal' }> }) {
    const p = stop.proposal;
    return (
        <li className="stop proposal" id={stopId(stop)} data-stop="proposal" data-id={p.id}>
            <p className="eyebrow">
                Proposal {p.id} · {p.date} ·{' '}
                {p.appliedIn
                    ? `applied in ${productName[p.appliedIn.product as Product]} v${p.appliedIn.version}`
                    : p.status}
            </p>
            <h2>
                <Link href={`/proposals/${p.id}`} scroll={false}>
                    {p.title}
                </Link>
            </h2>
            {FIELDS.map(({ key, label, open }) => {
                const f = field(p, label);
                const body = f ? <Markdown>{f.text}</Markdown> : <p className="muted">Not recorded yet.</p>;
                return open ? (
                    <section key={key} className="field" data-field={key}>
                        <h3>{f?.label ?? label}</h3>
                        {body}
                    </section>
                ) : (
                    <details key={key} className="field" data-field={key}>
                        <summary>{f?.label ?? label}</summary>
                        {body}
                    </details>
                );
            })}
        </li>
    );
}

export default function History() {
    const stops = walk([...versionsOf('arc'), ...versionsOf('reviewer')], allProposals());
    const versionCount = LANES.map(
        ({ product }) => `${versionsOf(product).length} of ${productName[product]}`,
    );
    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">History</p>
                <h1>How ARC got here, one reason at a time.</h1>
                <p className="lede">
                    Since the proposal process began, nothing in ARC changes without a proposal: what was
                    observed, the change, the effect expected, and later the effect measured. {stops.length}{' '}
                    stops, oldest first: the versions ({versionCount.join(', ')}) and the{' '}
                    {allProposals().length} proposals between them.
                </p>
            </header>
            <Overview stops={stops} />
            <ol className="walk">
                {stops.map((s) =>
                    s.kind === 'version' ? (
                        <VersionStop key={s.id} stop={s} />
                    ) : (
                        <ProposalStop key={s.id} stop={s} />
                    ),
                )}
            </ol>
        </div>
    );
}
