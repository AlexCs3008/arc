import type { Metadata } from 'next';
import Link from 'next/link';
import Tour from '@/components/Tour';
import {
    ConversationsFigure,
    HarnessFigure,
    LoopFigure,
    NextFigure,
    ProblemFigure,
    ReviewerFigure,
    RitualFigure,
    StackFigure,
} from '@/components/Figures';
import {
    allProposals,
    architecture,
    currentVersion,
    evidence,
    productName,
    versionPath,
    versionsOf,
} from '@/lib/content';
import { byAgent, inWords, SCORES } from '@/lib/evidence';
import { AUTHOR, LAYER_PURPOSE, layerStyle, RINGOSTAR, WHAT_ARC_IS } from '@/lib/site';

export const metadata: Metadata = {
    title: { absolute: 'ARC: an open study of AI coding agents at work' },
    description:
        'Can a standard way of working make AI coding agents do better work? A study in the open, by Alejandro Alonso R.',
};

const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
const plain = (md: string) => md.replace(/\*\*|`/g, '');

const TITLES = [
    'The question',
    'The problem',
    'The idea',
    'A day with ARC',
    WHAT_ARC_IS.title,
    'How it is checked',
    'What is known so far',
    'What comes next',
];

// Ink birds on the tour: a perch on a screen's figure, and the flock that flies between them.
async function Perched({ screen, children }: { screen: number; children: React.ReactNode }) {
    const birds = await import('@/components/birds/Birds');
    return <birds.Perch screen={screen}>{children}</birds.Perch>;
}

async function Flock() {
    const birds = await import('@/components/birds/Birds');
    return <birds.Flock />;
}

function Screen({ n, children, figure }: { n: number; children: React.ReactNode; figure: React.ReactNode }) {
    return (
        <section className="screen" id={`screen-${n + 1}`} aria-labelledby={`screen-${n + 1}-title`}>
            <div className="wrap screen-inner">
                <div className="screen-says">
                    <p className="eyebrow">
                        {n + 1} of {TITLES.length} &middot; {TITLES[n]}
                    </p>
                    {children}
                </div>
                <div className="screen-figure" data-title={TITLES[n]}>
                    {figure}
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    const arc = currentVersion('arc');
    const reviewer = currentVersion('reviewer');
    const arch = architecture();
    const project = evidence();
    const t = project.totals;
    const agents = byAgent(project.sessions).filter((a) => a.agent !== 'general');
    const reviewed = new Set(project.reviews.map((r) => r.id)).size;
    const proposals = allProposals();
    const toReviewer = proposals.filter((p) => p.appliedIn?.product === 'reviewer').length;
    const arcVersions = versionsOf('arc');
    const start = arch.rituals.find((r) => r.id === 'start');
    const purpose = reviewer.text.replace(/\s+/g, ' ').match(/an honest low score[^.]*\./)?.[0];
    const perReview = t.reviewCostUsd / t.reviews;
    const byDate = new Map<string, string[]>();
    for (const v of [...versionsOf('arc'), ...versionsOf('reviewer')])
        if (v.date)
            byDate.set(v.date, [
                ...(byDate.get(v.date) ?? []),
                `${productName[v.product as 'arc' | 'reviewer']} v${v.version}`,
            ]);
    const marks = [...byDate]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([date, names]) => ({
            date,
            label:
                names.length > 1 && names.every((x) => x.startsWith('Session reviewer'))
                    ? `Reviewer ${names.map((x) => x.split(' ').at(-1)).join(', ')}`
                    : names.join(', ').replace('Session reviewer', 'Reviewer'),
        }));

    return (
        <>
            <h1 className="visually-hidden">ARC, an open study of AI coding agents at work</h1>
            <Tour titles={TITLES}>
                <Screen
                    n={0}
                    figure={
                        <Perched screen={1}>
                            <LoopFigure version={arc.version} />
                        </Perched>
                    }
                >
                    <h2 id="screen-1-title" className="screen-lead">
                        Can a standard way of working make AI coding agents do better work?
                    </h2>
                    <p>
                        ARC is a way of running a software project with Claude Code (an AI agent that writes
                        code) as a small organization: written rules, a plan, a memory of short files, and a
                        team of agents that each own one part of the work. This site follows an open study of
                        it: how the agents perform, how to measure that, and what to change.
                    </p>
                    <p className="state">
                        Where it stands: one project, {t.conversations} saved conversations ({t.beforeArc}{' '}
                        before ARC, {t.afterArc} with it), {reviewed} of them scored by a reviewer that is
                        still being tuned, and no conclusion yet.
                    </p>
                    <p className="byline">
                        By {AUTHOR.name} &middot; <a href={AUTHOR.url}>GitHub: {AUTHOR.github}</a>
                    </p>
                    <p className="tour-length">
                        A short tour in {inWords(TITLES.length)} screens, about two minutes.{' '}
                        <span className="tour-only">
                            Move with the buttons below, the arrow keys, or a swipe.
                        </span>
                    </p>
                </Screen>

                <Screen
                    n={1}
                    figure={
                        <Perched screen={2}>
                            <ProblemFigure
                                agents={['frontend', 'audio', 'content'].filter((a) =>
                                    agents.some((x) => x.agent === a),
                                )}
                            />
                        </Perched>
                    }
                >
                    <h2 id="screen-2-title">One conversation cannot hold every job.</h2>
                    <p>
                        The author had tried many ways of organizing Claude Code sessions (a session is one
                        conversation with the agent) and wanted one standard way, written down, that could
                        keep getting better.
                    </p>
                    <p>
                        The trigger was RingoStar, {RINGOSTAR}. One session there had to improve the
                        interface, the sound detection and the content. Those jobs cover most of the code and
                        need very different context, so they became three agents, each with its own files,
                        notes and history.
                    </p>
                </Screen>

                <Screen
                    n={2}
                    figure={
                        <>
                            <Perched screen={3}>
                                <StackFigure layers={arc.layers} />
                            </Perched>
                            <ol className="layer-cards">
                                {[...arc.layers].reverse().map((l) => (
                                    <li key={l.layer} style={layerStyle(l.layer)}>
                                        <span className="layer-name">
                                            {l.layer} {l.name}
                                        </span>
                                        <span className="layer-for">{LAYER_PURPOSE[l.layer]}</span>
                                        <span className="layer-files">{plain(l.what)}</span>
                                    </li>
                                ))}
                            </ol>
                        </>
                    }
                >
                    <h2 id="screen-3-title">Run the project like a small organization.</h2>
                    <p>
                        You are the founder: the person who decides. The rules, the plan and the memory are
                        short files that every session reads first, so each one starts briefed and stays
                        narrow. Specialist agents (Claude Code sessions with a role) each own one area and
                        hand the rest to its owner.
                    </p>
                    <p>
                        ARC sets this up in {inWords(arc.layers.length)} layers, from the checks at the bottom
                        to the daily rituals at the top.
                    </p>
                    <p>
                        <Link href={versionPath(arc)} scroll={false}>
                            Read ARC v{arc.version} in full
                        </Link>
                    </p>
                </Screen>

                <Screen
                    n={3}
                    figure={
                        <Perched screen={4}>
                            <RitualFigure arch={arch} ritualId="start" />
                        </Perched>
                    }
                >
                    <h2 id="screen-4-title">Every session starts and ends the same way.</h2>
                    <p>
                        These fixed steps are ARC&apos;s rituals. At the start an agent reads a few short
                        files, never everything. At the end it writes down what it did, what it checked and
                        what it did not. Each agent has a charter (its job description: what it owns and must
                        not touch), notes (where it left off) and an inbox (work other agents handed it).
                    </p>
                    {start && (
                        <ol className="steps">
                            {start.steps.map((s) => (
                                <li key={s.link}>{s.caption}</li>
                            ))}
                        </ol>
                    )}
                    <p>
                        <Link href="/architecture">
                            See all {inWords(arch.rituals.length)} rituals move, in 3D
                        </Link>
                    </p>
                </Screen>

                <Screen n={4} figure={<HarnessFigure version={arc.version} />}>
                    <h2 id="screen-5-title">{WHAT_ARC_IS.heading}</h2>
                    <p>{WHAT_ARC_IS.is}</p>
                    <h3>{WHAT_ARC_IS.notTitle}</h3>
                    <ul className="nots">
                        {WHAT_ARC_IS.not.map((n) => (
                            <li key={n.lead}>
                                <strong>{n.lead}</strong> {n.rest}
                            </li>
                        ))}
                    </ul>
                    <p>
                        <Link href={versionPath(arc)} scroll={false}>
                            {WHAT_ARC_IS.readOpening} v{arc.version}
                        </Link>
                    </p>
                </Screen>

                <Screen
                    n={5}
                    figure={
                        <Perched screen={6}>
                            <ReviewerFigure />
                        </Perched>
                    }
                >
                    <h2 id="screen-6-title">A second model reviews each session.</h2>
                    <p>
                        After a session, the reviewer (another Claude model, given a fixed set of
                        instructions) reads a short summary of it: what was asked, what the agent did, which
                        checks ran, what it reported. It gives {inWords(SCORES.length)} scores and answers
                        three questions in words. One review costs about ${perReview.toFixed(2)}.
                    </p>
                    {purpose && (
                        <blockquote className="quote">
                            In its own instructions: &ldquo;{purpose.replace(/^a/, 'A')}&rdquo;
                        </blockquote>
                    )}
                    <p>
                        <Link href="/reviewer">How the reviewer works</Link>
                    </p>
                </Screen>

                <Screen n={6} figure={<ConversationsFigure sessions={project.sessions} />}>
                    <h2 id="screen-7-title">Early numbers, and no verdict yet.</h2>
                    <h3>Known</h3>
                    <ul>
                        <li>
                            One project has run on ARC for {t.afterArc} saved conversations:{' '}
                            {t.afterArc - t.agentRuns} the founder started and {t.agentRuns} agent runs that
                            those sessions started, with {inWords(agents.length)} agents at work.
                        </li>
                        <li>
                            The reviewer has written {t.reviews} scorecards on {reviewed} of these
                            conversations (some twice, to see whether it agrees with itself), for $
                            {t.reviewCostUsd.toFixed(2)} in all.{' '}
                            {toReviewer === proposals.length
                                ? `All ${inWords(proposals.length)} changes made so far went to the reviewer, the measuring tool; ARC's own text is still`
                                : `${cap(inWords(toReviewer))} of the ${inWords(proposals.length)} changes made so far went to the reviewer, the measuring tool; the other ${inWords(proposals.length - toReviewer)} changed ARC's own text, now at`}{' '}
                            v{arc.version}.
                        </li>
                    </ul>
                    <h3>Not known yet</h3>
                    <ul>
                        <li>
                            Whether ARC makes the work better: only {inWords(t.beforeArc)} conversations came
                            before it, and every conversation did different work.
                        </li>
                        <li>Whether the reviewer&apos;s scores match what a person would say.</li>
                    </ul>
                    <p>
                        <Link href="/evidence">See the evidence</Link>
                    </p>
                </Screen>

                <Screen
                    n={7}
                    figure={
                        <Perched screen={8}>
                            <NextFigure marks={marks} />
                        </Perched>
                    }
                >
                    <h2 id="screen-8-title">The study goes on, in the open.</h2>
                    <p>
                        The author keeps working on projects with ARC and reviewing the sessions. From time to
                        time the reviews are read, changes to ARC are proposed with the evidence behind them,
                        and new versions are published here. Every version stays readable in full, and every
                        change keeps its reason.
                    </p>
                    <p className="byline">
                        ARC is written and studied by {AUTHOR.name} Follow the work on{' '}
                        <a href={AUTHOR.url}>GitHub: {AUTHOR.github}</a>.
                    </p>
                    <p className="screen-actions">
                        <Link className="button" href={versionPath(arc)} scroll={false}>
                            Read ARC v{arc.version}
                        </Link>
                        <Link className="button secondary" href="/changes">
                            Every change so far
                        </Link>
                    </p>
                    {arcVersions.length === 1 && (
                        <p className="muted">
                            The next version of ARC will be the first one made through a proposal.
                        </p>
                    )}
                </Screen>
            </Tour>
            <Flock />
        </>
    );
}
