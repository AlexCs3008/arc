import type { Metadata } from 'next';
import Link from 'next/link';
import ArchitectureView from '@/components/ArchitectureView';
import InkBird from '@/components/birds/InkBird';
import { inline } from '@/lib/inline';
import { inWords } from '@/lib/evidence';
import { architecture } from '@/lib/content';
import { layerStyle } from '@/lib/site';

export const metadata: Metadata = {
    title: 'How it works',
    description: 'How ARC works: its layers, files, agents and daily rituals, in 3D and in words.',
};

export default function ArchitecturePage() {
    const arch = architecture();
    const label = (id: string) => arch.nodes.find((n) => n.id === id)?.label ?? id;
    const groups = [
        {
            title: 'Above the layers: who works',
            layer: null,
            nodes: arch.nodes.filter((n) => n.layer === null),
        },
        ...arch.layers.map((l) => ({
            title: `Layer ${l.layer} · ${l.name}`,
            layer: l.layer,
            nodes: arch.nodes.filter((n) => n.layer === l.layer),
        })),
    ];

    return (
        <>
            <div className="wrap">
                <header className="arch-head">
                    <p className="eyebrow">How it works · ARC v{arch.version}</p>
                    <h1>The files, the agents, and what moves between them.</h1>
                    <p className="lede">
                        {inWords(arch.layers.length).replace(/^./, (c) => c.toUpperCase())} layers of short
                        files, and who reads and writes them. Press a ritual to watch one routine step by
                        step; drag to turn the layers.
                    </p>
                </header>
            </div>
            <div className="wrap wide">
                <ArchitectureView arch={arch} />
            </div>

            <div className="wrap arch-list">
                <h2 id="as-a-list">The same, in words</h2>
                <section className="block">
                    <h3>The rituals, step by step</h3>
                    <div className="ritual-cards">
                        {arch.rituals.map((r) => (
                            <div key={r.id} data-ritual={r.id} className="ritual-card">
                                {r.id === 'hire' && <InkBird bird="stork" place="architecture" />}
                                <h4>{r.name}</h4>
                                <ol>
                                    {r.steps.map((s) => (
                                        <li key={s.link}>{s.caption}</li>
                                    ))}
                                </ol>
                            </div>
                        ))}
                    </div>
                </section>

                <details className="fold">
                    <summary>Every file and agent, with what ARC says about it ({arch.nodes.length})</summary>
                    {groups.map((g) => (
                        <section key={g.title} className="block" style={layerStyle(g.layer)}>
                            <h3 className={g.layer === null ? undefined : 'layer-heading'}>{g.title}</h3>
                            {g.nodes.length === 0 ? (
                                <p className="muted">No files: this layer is the rituals above.</p>
                            ) : (
                                <dl>
                                    {g.nodes.map((n) => (
                                        <div key={n.id} data-node={n.id}>
                                            <dt>{n.label}</dt>
                                            <dd>
                                                {inline(n.quote)}{' '}
                                                <Link
                                                    href={`/arc/${arch.version}#${n.sectionSlug}`}
                                                    scroll={false}
                                                >
                                                    {inline(n.section)}
                                                </Link>
                                            </dd>
                                        </div>
                                    ))}
                                </dl>
                            )}
                        </section>
                    ))}
                </details>

                <details className="fold">
                    <summary>What moves between them ({arch.links.length} lines)</summary>
                    <ul>
                        {arch.links.map((l) => (
                            <li key={l.id} data-link={l.id}>
                                {label(l.from)} <span className="muted">{l.kind}</span> {label(l.to)}
                            </li>
                        ))}
                    </ul>
                </details>
            </div>
        </>
    );
}
