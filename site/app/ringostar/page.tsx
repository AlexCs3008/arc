import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';
import Deck from '@/components/Deck';
import Flow from '@/components/Flow';
import Relay from '@/components/Relay';
import { evidence } from '@/lib/content';
import { inWords } from '@/lib/evidence';
import {
    AGENT_TINT,
    CAPTURES,
    FLOW_CAPTIONS,
    FLOW_END,
    FLOW_FAIL,
    FLOW_LENGTH,
    FLOW_RUNS,
    FLOW_SAYS,
    FOUNDER_DID,
    RELAY,
    flowNumbers,
    showcaseNumbers,
} from '@/lib/showcase';
import './ringostar.css';

// The game's own face cannot be served on the web; Archivo at its narrowest is the closest (D-021).
const display = localFont({
    src: '../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
    variable: '--font-display',
    weight: '100 900',
    display: 'swap',
    declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

export const metadata: Metadata = {
    title: 'RingoStar',
    description:
        'RingoStar, the guitar game for the Mac that is the first project run on ARC: the game, the team of agents that builds it, and the record they keep.',
};

// The slide's number, large and faint behind its words.
const ordinal = (i: number) => (
    <span className="rs-num display" aria-hidden="true">
        {i}
    </span>
);

export default function RingoStarPage() {
    const n = showcaseNumbers(evidence());
    const flow = flowNumbers(evidence());
    const closing = (
        <>
            <span data-number="runs" className="flow-first">
                {inWords(flow.runs)}
            </span>{' '}
            runs, <span data-number="runAgents">{inWords(flow.agents)}</span> agents,{' '}
            <span data-number="runCommits">{flow.commits}</span> commits, one conversation. Then the founder
            plays it.
        </>
    );
    const flowSteps = (
        <>
            <p>One real session, step by step.</p>
            <ol>
                {FLOW_CAPTIONS.map((c) => (
                    <li key={c.t0}>{c.text}</li>
                ))}
                <li>{closing}</li>
            </ol>
            <p>The runs, in the order they started:</p>
            <ol>
                {FLOW_RUNS.map((r) => (
                    <li key={r.agent + r.does} data-run={r.agent}>
                        {r.agent}: {r.does}
                    </li>
                ))}
            </ol>
        </>
    );
    const steps = [
        ...RELAY.map((r, i) => ({
            mark: i === 0 ? r.agent[0] : String(i),
            name: r.agent,
            did: r.did,
            tint: r.tint,
        })),
        { mark: '', name: 'the founder', did: FOUNDER_DID, tint: '#0e0e0f', star: true },
    ];
    const tiles = [
        { key: 'conversations', value: n.conversations, label: 'conversations' },
        { key: 'commits', value: n.commits, label: 'commits' },
        { key: 'handoffs', value: n.handoffs, label: 'handoffs' },
        { key: 'decisions', value: n.decisions, label: 'decisions' },
        { key: 'founderChecks', value: n.founderChecks, label: 'founder’s checks' },
    ];
    const slides = [
        {
            id: 'game',
            name: 'The game',
            sub: 'Ringo Town',
            tint: '#d83a34',
            type: '#d83a34',
            ink: '#b0312d',
            children: (
                <>
                    <div className="rs-words">
                        {ordinal(1)}
                        <p className="rs-kicker caps">A guitar game for the Mac</p>
                        <h1 className="display">
                            Ringo <em>Star</em>
                        </h1>
                        <p className="rs-line">It listens to a real guitar and scores every chord.</p>
                    </div>
                    <div className="rs-shot">
                        <Image
                            {...CAPTURES.town}
                            unoptimized
                            preload
                            alt="The game's town square by day: five buildings with signs around a fountain, and the player in the middle."
                        />
                    </div>
                </>
            ),
        },
        {
            id: 'team',
            name: 'The team',
            sub: 'How ARC builds it',
            tint: '#e8742a',
            type: '#c9580f',
            ink: '#914b1f',
            children: (
                <>
                    <div className="rs-words">
                        {ordinal(2)}
                        <p className="rs-kicker caps">Built with ARC: one owner per part</p>
                        <h2 className="display small">
                            One screen <em data-number="relay">{inWords(RELAY.length)} agents</em>
                        </h2>
                        <Relay steps={steps} />
                    </div>
                    <div className="rs-shot trail">
                        <Image
                            {...CAPTURES.trail}
                            unoptimized
                            loading="lazy"
                            alt="A run in the game: a wagon and a herd cross a plain above a guitar neck that shows the chord to play."
                        />
                    </div>
                </>
            ),
        },
        {
            id: 'session',
            name: 'One session',
            sub: 'Agents side by side',
            tint: '#2e9e6b',
            type: '#26915f',
            ink: '#236c4b',
            children: (
                <>
                    <div className="rs-words">
                        {ordinal(3)}
                        <p className="rs-kicker caps">One real session, replayed</p>
                        <h2 className="display">
                            One prompt <em>{inWords(flow.runs)} runs</em>
                        </h2>
                        <p className="rs-line">
                            The manager splits the work, starts agents side by side, checks each report and
                            merges it.
                        </p>
                        <Link className="rs-cta display" href="/evidence">
                            See the evidence &rarr;
                        </Link>
                    </div>
                    <div className="rs-shot flow-shot">
                        <Flow
                            length={FLOW_LENGTH}
                            runs={FLOW_RUNS}
                            tints={AGENT_TINT}
                            says={FLOW_SAYS}
                            captions={FLOW_CAPTIONS}
                            fail={FLOW_FAIL}
                            end={FLOW_END}
                            closing={closing}
                            steps={flowSteps}
                        />
                        <dl className="rs-tiles">
                            {tiles.map((t) => (
                                <div key={t.key}>
                                    <dt className="caps">{t.label}</dt>
                                    <dd className="display" data-number={t.key}>
                                        {t.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </>
            ),
        },
    ];
    return (
        <div className={`rs ${display.variable}`}>
            <Deck label="RingoStar" slides={slides} />
        </div>
    );
}
