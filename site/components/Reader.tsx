import { notFound } from 'next/navigation';
import Markdown from '@/components/Markdown';
import Diff from '@/components/Diff';
import Contents from '@/components/Contents';
import TextLink from '@/components/TextLink';
import {
    allProposals,
    findProposal,
    findVersion,
    productName,
    versionPath,
    versionsOf,
    type Product,
} from '@/lib/content';
import { inWords } from '@/lib/evidence';
import { headings } from '@/lib/toc';

const cap = (w: string) => w[0].toUpperCase() + w.slice(1);

export function versionLabel(product: Product, version: string) {
    return `${productName[product]} v${version} · the full text`;
}

// One published version, in its original words, with a contents list; the note on where the text
// comes from, its proposals and its changes sit below it.
export function VersionReader({ product, version }: { product: Product; version: string }) {
    const v = findVersion(product, version);
    if (!v) notFound();
    const all = versionsOf(product);
    const before = all[all.indexOf(v) - 1];
    const removed = (v.text.match(/\[removed: [^\]]+\]/g) ?? []).length;
    const toc = [
        ...headings(v.text),
        { id: 'about-this-version', text: 'About this version' },
        ...(v.diff && before ? [{ id: 'changes', text: `What changed from v${before.version}` }] : []),
    ];
    return (
        <>
            <header className="reader-head">
                <p className="eyebrow">
                    {productName[product]} · v{v.version}
                    {v.date ? ` · ${v.date}` : ''}
                    {v.current ? ' · current' : ''}
                </p>
                <h1>{v.title ?? `${productName[product]} v${v.version}`}</h1>
                <nav className="meta-row" aria-label="Versions">
                    {all.map((x) => (
                        <TextLink
                            key={x.version}
                            href={versionPath(x)}
                            className={`pill${x === v ? ' on' : ''}`}
                        >
                            v{x.version}
                        </TextLink>
                    ))}
                </nav>
            </header>
            <div className="reader">
                <Contents items={toc} />
                <div>
                    <section id="full-text" aria-label="Full text">
                        <Markdown>{v.text}</Markdown>
                    </section>
                    <div className="reader-after">
                        <section className="block" id="about-this-version">
                            <h2>About this version</h2>
                            {v.notes && <Markdown>{v.notes}</Markdown>}
                            {removed > 0 && (
                                <p className="prose muted">
                                    {cap(inWords(removed))} paths to private files are shown as
                                    &ldquo;removed&rdquo;. Everything else is the published text, word for
                                    word.
                                </p>
                            )}
                        </section>
                        {v.proposals.length > 0 && (
                            <section className="block">
                                <h2>Proposals applied</h2>
                                <ul className="prose">
                                    {v.proposals.map((id) => (
                                        <li key={id}>
                                            <TextLink href={`/proposals/${id}`}>
                                                {id}: {findProposal(id)?.title}
                                            </TextLink>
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
                    </div>
                </div>
            </div>
        </>
    );
}

export function proposalLabel(id: string) {
    return `Proposal ${id} · the full record`;
}

// One proposal, every field as written, with the proposals before and after it.
export function ProposalReader({ id }: { id: string }) {
    const p = findProposal(id);
    if (!p) notFound();
    const all = allProposals();
    const i = all.indexOf(p);
    const [prev, next] = [all[i - 1], all[i + 1]];
    return (
        <>
            <header className="reader-head">
                <p className="eyebrow">
                    Proposal {p.id} · {p.date}
                </p>
                <h1>{p.title}</h1>
                <div className="meta-row">
                    <span className="pill on">{p.status}</span>
                    {p.appliedIn && (
                        <TextLink className="pill" href={versionPath(p.appliedIn)}>
                            {productName[p.appliedIn.product as Product]} v{p.appliedIn.version}
                        </TextLink>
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
            <nav className="meta-row" aria-label="Other proposals">
                {prev && (
                    <TextLink className="pill" href={`/proposals/${prev.id}`}>
                        Previous: {prev.id}
                    </TextLink>
                )}
                {next && (
                    <TextLink className="pill" href={`/proposals/${next.id}`}>
                        Next: {next.id}
                    </TextLink>
                )}
            </nav>
        </>
    );
}
