import type { Metadata } from 'next';
import Link from 'next/link';
import ArchitectureView from '@/components/ArchitectureView';
import { inline } from '@/lib/inline';
import { inWords } from '@/lib/evidence';
import { architecture } from '@/lib/content';

export const metadata: Metadata = {
    title: 'Architecture',
    description: 'The files, agents and rituals of ARC in 3D, each quoted from its text.',
};

export default function ArchitecturePage() {
    const arch = architecture();
    const label = (id: string) => arch.nodes.find((n) => n.id === id)?.label ?? id;
    const groups = [
        { title: 'Above the layers: who works', nodes: arch.nodes.filter((n) => n.layer === null) },
        ...arch.layers.map((l) => ({
            title: `Layer ${l.layer} · ${l.name}`,
            nodes: arch.nodes.filter((n) => n.layer === l.layer),
        })),
    ];

    return (
        <>
            <div className="wrap">
                <header className="page-head">
                    <p className="eyebrow">Architecture · ARC v{arch.version}</p>
                    <h1>The files, the agents, and what moves between them.</h1>
                    <p className="lede">
                        {inWords(arch.layers.length).replace(/^./, (c) => c.toUpperCase())} layers of short
                        files, and the people and agents who read and write them. Every label quotes
                        ARC&apos;s own text.
                    </p>
                </header>
            </div>
            <div className="wrap wide">
                <ArchitectureView arch={arch} />
            </div>

            <div className="wrap arch-list">
                <h2 id="as-a-list">The same, as a list</h2>
                {groups.map((g) => (
                    <section key={g.title} className="block">
                        <h3>{g.title}</h3>
                        {g.nodes.length === 0 ? (
                            <p className="muted">
                                No files: this layer is the rituals, the movement played above.
                            </p>
                        ) : (
                            <dl>
                                {g.nodes.map((n) => (
                                    <div key={n.id} data-node={n.id}>
                                        <dt>{n.label}</dt>
                                        <dd>
                                            {inline(n.quote)}{' '}
                                            <Link href={`/arc/${arch.version}#${n.sectionSlug}`}>
                                                {inline(n.section)}
                                            </Link>
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </section>
                ))}

                <section className="block">
                    <h3>What moves</h3>
                    <ul>
                        {arch.links.map((l) => (
                            <li key={l.id} data-link={l.id}>
                                {label(l.from)} <span className="muted">{l.kind}</span> {label(l.to)}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="block">
                    <h3>Rituals</h3>
                    {arch.rituals.map((r) => (
                        <div key={r.id} data-ritual={r.id}>
                            <h4>{r.name}</h4>
                            <ol>
                                {r.steps.map((s) => (
                                    <li key={s.link}>{s.caption}</li>
                                ))}
                            </ol>
                        </div>
                    ))}
                </section>
            </div>
        </>
    );
}
