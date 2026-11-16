import Link from 'next/link';
import HeroScene from '@/components/HeroScene';
import { allProposals, currentVersion, productName, versionPath } from '@/lib/content';
import { inWords } from '@/lib/evidence';
import { layerStyle } from '@/lib/site';

const plain = (md: string) => md.replace(/\*\*|`/g, '');
const cap = (w: string) => w[0].toUpperCase() + w.slice(1);

export default function Home() {
    const arc = currentVersion('arc');
    const idea = arc.intro.find((p) => p.startsWith('The idea:')) ?? arc.intro[0];
    const latest = [currentVersion('reviewer'), arc];
    const proposals = allProposals();
    const applied = proposals.filter((p) => p.status === 'applied').length;

    return (
        <>
            <section className="hero" id="hero">
                <div className="hero-sticky wrap">
                    <div>
                        <p className="eyebrow">
                            ARC v{arc.version} · {arc.date}
                        </p>
                        <h1>
                            Run every project like a <span className="gradient">small organization.</span>
                        </h1>
                        <p className="lede">{plain(idea.replace(/^The idea: [^.]*\.\s*/, ''))}</p>
                        <div className="hero-actions">
                            <Link className="button" href={versionPath(arc)}>
                                Read ARC v{arc.version}
                            </Link>
                            <Link className="button secondary" href="/history">
                                See how it changes
                            </Link>
                        </div>
                    </div>
                    <HeroScene layers={arc.layers.map(({ layer, name }) => ({ layer, name }))} track="hero" />
                </div>
            </section>

            <section className="section wrap" aria-labelledby="layers">
                <p className="eyebrow">The layers</p>
                <h2 id="layers">{cap(inWords(arc.layers.length))} layers, set up in order.</h2>
                <p className="lede">
                    From the first commit to the rituals every session follows. Each layer is a handful of
                    short files with one job.
                </p>
                <p style={{ margin: '-28px 0 40px' }}>
                    <Link className="button secondary" href="/architecture">
                        Explore the architecture in 3D
                    </Link>
                </p>
                <ol className="layers">
                    {arc.layers.map((l) => (
                        <li key={l.layer} style={layerStyle(l.layer)}>
                            <span className="num">Layer {l.layer}</span>
                            <h3>{l.name}</h3>
                            <p>{plain(l.what)}</p>
                            <p className="when">When: {l.when}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="section wrap" aria-labelledby="changes">
                <p className="eyebrow">How it changes</p>
                <h2 id="changes">Every change has a reason you can read.</h2>
                <p className="lede">
                    Published versions are never edited. A change starts as a proposal with the evidence
                    behind it, and the founder approves it. So far: {proposals.length} proposals, {applied} of
                    them applied.
                </p>
                <div className="cards">
                    {latest.map((v) => (
                        <Link key={v.product} className="card" href={versionPath(v)}>
                            <p className="eyebrow">
                                {productName[v.product as 'arc' | 'reviewer']} · v{v.version} · {v.date}
                            </p>
                            <h3>{v.title}</h3>
                            <p>
                                {v.proposals.length > 0
                                    ? `${v.proposals.length} proposals: ${v.proposals.join(', ')}`
                                    : 'The baseline, before the proposal process.'}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}
