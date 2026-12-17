import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import InkBird from '@/components/birds/InkBird';
import Sideways from '@/components/Sideways';
import {
    allProposals,
    productName,
    versionPath,
    versionsOf,
    type Product,
    type Proposal,
} from '@/lib/content';
import { inWords } from '@/lib/evidence';
import { stopId, walk, type Stop } from '@/lib/history';
import { PROPOSAL_LINES } from '@/lib/story';

export const metadata: Metadata = {
    title: 'Changes',
    description:
        'Every version of ARC and of its session reviewer, and the proposals that made them, each in three plain lines.',
};

const LANES: { product: Product; about: string }[] = [
    { product: 'arc', about: 'The text of ARC' },
    { product: 'reviewer', about: 'Scores a working session; part of ARC' },
];

const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
const proposalAnchor = (id: string) => `proposal-${id}`;

function Overview({ stops }: { stops: Stop[] }) {
    const dates = [...new Set(stops.map((s) => s.date))].sort();
    const laneOf = (s: Stop) =>
        s.kind === 'version' ? s.version.product : (s.proposal.appliedIn?.product ?? 'arc');
    return (
        <nav className="overview" aria-label="Timeline overview">
            <Sideways label="Timeline overview">
                <div className="overview-grid" style={{ '--dates': dates.length } as CSSProperties}>
                    <span />
                    {dates.map((d, i) => (
                        <span key={d} className="overview-date" style={{ '--d': i } as CSSProperties}>
                            {d}
                            {i > 0 && days(dates[i - 1], d) > 1 && (
                                <span className="overview-gap"> · {days(dates[i - 1], d)} days later</span>
                            )}
                        </span>
                    ))}
                    {LANES.map(({ product, about }, lane) => (
                        <div key={product} className="overview-lane" style={{ display: 'contents' }}>
                            <span className="overview-name" style={{ '--l': lane } as CSSProperties}>
                                {productName[product]}
                                <span>{about}</span>
                            </span>
                            {dates.map((d, i) => (
                                <span
                                    key={d}
                                    className="overview-cell"
                                    style={{ '--d': i, '--l': lane } as CSSProperties}
                                >
                                    {stops
                                        .filter((s) => s.date === d && laneOf(s) === product)
                                        .map((s) =>
                                            s.kind === 'version' ? (
                                                <Link
                                                    key={s.id}
                                                    href={versionPath(s.version)}
                                                    scroll={false}
                                                    className="mark version"
                                                >
                                                    v{s.version.version}
                                                </Link>
                                            ) : (
                                                <a
                                                    key={s.id}
                                                    href={`#${proposalAnchor(s.id)}`}
                                                    className="mark proposal"
                                                >
                                                    {s.id}
                                                </a>
                                            ),
                                        )}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </Sideways>
        </nav>
    );
}

function ProposalCard({ p }: { p: Proposal }) {
    const lines = PROPOSAL_LINES[p.id];
    return (
        <li className="proposal-card" id={proposalAnchor(p.id)} data-stop="proposal" data-id={p.id}>
            <p className="eyebrow">
                {p.id} · {p.date} ·{' '}
                {p.appliedIn
                    ? `applied in ${productName[p.appliedIn.product as Product]} v${p.appliedIn.version}`
                    : p.status}
            </p>
            <h3>{p.title}</h3>
            {lines ? (
                <dl>
                    <div data-line="noticed">
                        <dt>Noticed</dt>
                        <dd>{lines.noticed}</dd>
                    </div>
                    <div data-line="changed">
                        <dt>Changed</dt>
                        <dd>{lines.changed}</dd>
                    </div>
                    <div data-line="result">
                        <dt>Result</dt>
                        <dd>{lines.result}</dd>
                    </div>
                </dl>
            ) : (
                <p className="muted">{p.statusText}</p>
            )}
            <Link href={`/proposals/${p.id}`} scroll={false} className="more">
                The full record
            </Link>
        </li>
    );
}

export default function Changes() {
    const stops = walk([...versionsOf('arc'), ...versionsOf('reviewer')], allProposals());
    const proposals = allProposals();
    const arc = versionsOf('arc');
    const toReviewer = proposals.filter((p) => p.appliedIn?.product === 'reviewer').length;
    const onlyReviewer = proposals.length > 0 && toReviewer === proposals.length && arc.length === 1;
    const versions = stops.filter((s): s is Extract<Stop, { kind: 'version' }> => s.kind === 'version');

    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">Changes</p>
                <h1>What has changed, and why.</h1>
                <p className="lede">
                    {onlyReviewer
                        ? `Every proposal so far, all ${inWords(proposals.length)}, changed the session reviewer, the tool that scores sessions. ARC's own text has not changed yet: it is still v${arc[0].version}. The measuring tool came first, so that changes to ARC can later be judged by it.`
                        : `${cap(inWords(proposals.length))} proposals so far: ${inWords(toReviewer)} changed the session reviewer, the tool that scores sessions, and ${inWords(proposals.length - toReviewer)} changed ARC's own text. Each one starts from something seen in real sessions.`}
                </p>
                <p className="page-note">
                    Nothing changes without a proposal: what was noticed, the change, the effect expected, and
                    later the effect measured. Published versions are never edited.
                </p>
                <InkBird bird="quetzal" place="changes" line />
            </header>

            <Overview stops={stops} />

            <section aria-labelledby="versions" className="changes-section">
                <h2 id="versions">Every version</h2>
                <Sideways label="Every version">
                    <ol className="rail">
                        {versions.map((s) => {
                            const v = s.version;
                            const path = versionPath(v);
                            return (
                                <li
                                    key={s.id}
                                    className={`rail-card ${v.product}`}
                                    id={stopId(s)}
                                    data-stop="version"
                                    data-id={`${v.product}-${v.version}`}
                                >
                                    <p className="eyebrow">
                                        {v.product === 'arc' ? 'ARC' : 'Reviewer'} · {v.date}
                                    </p>
                                    <p className="rail-version">v{v.version}</p>
                                    <h3>{v.title}</h3>
                                    <p className="rail-from">
                                        {v.proposals.length > 0 ? (
                                            <>
                                                Made by{' '}
                                                {v.proposals.map((id, i) => (
                                                    <span key={id}>
                                                        {i > 0 && ', '}
                                                        <a href={`#${proposalAnchor(id)}`}>{id}</a>
                                                    </span>
                                                ))}
                                            </>
                                        ) : (
                                            'The first version, before any proposal.'
                                        )}
                                    </p>
                                    <p className="rail-links">
                                        <Link href={path} scroll={false}>
                                            Read the full text
                                        </Link>
                                        {v.diff && s.previous && (
                                            <Link href={`${path}#changes`} scroll={false}>
                                                What changed: {v.diff.added} lines added, {v.diff.removed}{' '}
                                                removed
                                            </Link>
                                        )}
                                    </p>
                                </li>
                            );
                        })}
                    </ol>
                </Sideways>
            </section>

            <section aria-labelledby="proposals" className="changes-section">
                <h2 id="proposals">Every proposal, in three lines</h2>
                <ol className="proposal-list">
                    {[...proposals].reverse().map((p) => (
                        <ProposalCard key={p.id} p={p} />
                    ))}
                </ol>
            </section>
        </div>
    );
}
