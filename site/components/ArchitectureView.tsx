'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { Architecture } from '@/lib/architecture';
import { inline } from '@/lib/inline';
import Sideways from '@/components/Sideways';

const ArchitectureScene = dynamic(() => import('@/components/ArchitectureScene'), { ssr: false });

const STEP_MS = 3200;

function hasWebGL(): boolean {
    try {
        const c = document.createElement('canvas');
        return Boolean(c.getContext('webgl2') ?? c.getContext('webgl'));
    } catch {
        return false;
    }
}

export default function ArchitectureView({ arch }: { arch: Architecture }) {
    const [webgl, setWebgl] = useState<boolean | null>(null);
    const [still, setStill] = useState(false);
    const [selected, setSelected] = useState<string | null>(null);
    const [ritualId, setRitualId] = useState<string | null>(arch.rituals[0]?.id ?? null);
    const [step, setStep] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [apart, setApart] = useState(true);
    const [narrow, setNarrow] = useState(false);

    useEffect(() => {
        const media = matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setStill(media.matches);
        // Browser-only facts, read once after mount.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setWebgl(hasWebGL());
        setNarrow(matchMedia('(max-width: 700px)').matches);
        update();
        media.addEventListener('change', update);
        return () => media.removeEventListener('change', update);
    }, []);

    const ritual = arch.rituals.find((r) => r.id === ritualId) ?? null;

    useEffect(() => {
        if (!ritual || !playing) return;
        if (step >= ritual.steps.length - 1) {
            const t = setTimeout(() => setPlaying(false), STEP_MS);
            return () => clearTimeout(t);
        }
        const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
        return () => clearTimeout(t);
    }, [ritual, playing, step]);

    const byId = useMemo(() => Object.fromEntries(arch.nodes.map((n) => [n.id, n])), [arch]);
    const layerName = (layer: number | null) =>
        layer === null
            ? 'Above the layers'
            : `Layer ${layer} · ${arch.layers.find((l) => l.layer === layer)?.name}`;

    const state = useMemo(() => {
        const visited = new Set<string>();
        let focus: Set<string> | null = null;
        let activeLink: string | null = null;
        if (ritual) {
            focus = new Set();
            ritual.steps.forEach((s, i) => {
                const [from, to] = s.link.split('>');
                focus?.add(from);
                focus?.add(to);
                if (i < step) visited.add(s.link);
            });
            activeLink = ritual.steps[step]?.link ?? null;
        }
        return { selected, activeLink, visited, focus, apart, still };
    }, [ritual, step, selected, apart, still]);

    const startRitual = (id: string) => {
        setRitualId(id);
        setStep(0);
        setSelected(null);
        setPlaying(!still);
    };

    const node = selected ? byId[selected] : null;
    const connections = node ? arch.links.filter((l) => l.from === node.id || l.to === node.id) : [];

    return (
        <section className="arch" aria-label="Architecture, in 3D">
            <Sideways label="Rituals">
                <div className="arch-controls" role="group" aria-label="Rituals">
                    <span className="eyebrow">Play a ritual</span>
                    {arch.rituals.map((r) => (
                        <button
                            key={r.id}
                            type="button"
                            className={`chip${r.id === ritualId ? ' on' : ''}`}
                            aria-pressed={r.id === ritualId}
                            onClick={() => startRitual(r.id)}
                        >
                            {r.name}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="chip ghost"
                        aria-pressed={!apart}
                        onClick={() => setApart((a) => !a)}
                    >
                        {apart ? 'Stack the layers' : 'Pull the layers apart'}
                    </button>
                </div>
            </Sideways>

            <div className="arch-stage">
                <div className={`arch-canvas${apart ? '' : ' stacked'}${narrow ? ' narrow' : ''}`}>
                    {webgl === false ? (
                        <p className="arch-fallback">
                            This browser cannot draw the 3D view. Everything in it is listed below.
                        </p>
                    ) : webgl ? (
                        <ArchitectureScene
                            narrow={narrow}
                            arch={arch}
                            state={state}
                            onSelect={(id) => setSelected((s) => (s === id ? null : id))}
                        />
                    ) : null}
                </div>

                <aside className="arch-panel" aria-live="polite">
                    {ritual ? (
                        <div className="ritual">
                            <p className="eyebrow">
                                {ritual.name} · step&nbsp;{step + 1}&nbsp;of&nbsp;{ritual.steps.length}
                            </p>
                            <p className="caption">{ritual.steps[step].caption}</p>
                            <div className="ritual-buttons">
                                <button
                                    type="button"
                                    className="chip"
                                    disabled={step === 0}
                                    onClick={() => {
                                        setPlaying(false);
                                        setStep((s) => s - 1);
                                    }}
                                >
                                    Previous
                                </button>
                                <button
                                    type="button"
                                    className="chip"
                                    disabled={step === ritual.steps.length - 1}
                                    onClick={() => {
                                        setPlaying(false);
                                        setStep((s) => s + 1);
                                    }}
                                >
                                    Next
                                </button>
                                {!still && (
                                    <button
                                        type="button"
                                        className="chip"
                                        onClick={() => setPlaying((p) => !p)}
                                    >
                                        {playing ? 'Pause' : 'Play'}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="chip ghost"
                                    onClick={() => {
                                        setRitualId(null);
                                        setPlaying(false);
                                    }}
                                >
                                    Show every line
                                </button>
                            </div>
                            <blockquote className="quote">{inline(ritual.quote)}</blockquote>
                            <Link
                                className="source"
                                href={`/arc/${arch.version}#${ritual.sectionSlug}`}
                                scroll={false}
                            >
                                ARC v{arch.version}, “{inline(ritual.section)}”
                            </Link>
                        </div>
                    ) : null}
                    {node ? (
                        <div className="node">
                            <p className="eyebrow">
                                {layerName(node.layer)} · {node.kind}
                            </p>
                            <h2>{node.label}</h2>
                            <blockquote className="quote">{inline(node.quote)}</blockquote>
                            <Link
                                className="source"
                                href={`/arc/${arch.version}#${node.sectionSlug}`}
                                scroll={false}
                            >
                                ARC v{arch.version}, “{inline(node.section)}”
                            </Link>
                            {connections.length > 0 && (
                                <ul className="connections">
                                    {connections.map((l) => {
                                        const pick = (id: string) =>
                                            id === node.id ? (
                                                node.label
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="link-button"
                                                    onClick={() => setSelected(id)}
                                                >
                                                    {byId[id].label}
                                                </button>
                                            );
                                        return (
                                            <li key={l.id}>
                                                {pick(l.from)} {l.kind} {pick(l.to)}
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    ) : !ritual ? (
                        <p className="hint">
                            Drag to turn, scroll to zoom. Select a file or an agent to read what ARC says
                            about it, or play a ritual to watch what moves.
                        </p>
                    ) : null}
                </aside>
            </div>
        </section>
    );
}
