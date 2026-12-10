import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import localFont from 'next/font/local';
import Deck from '@/components/Deck';
import Relay from '@/components/Relay';
import { evidence } from '@/lib/content';
import { inWords } from '@/lib/evidence';
import { CAPTURES, FOUNDER_DID, RELAY, showcaseNumbers } from '@/lib/showcase';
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
            id: 'record',
            name: 'The record',
            sub: 'Everything written down',
            tint: '#2e9e6b',
            type: '#26915f',
            ink: '#236c4b',
            children: (
                <>
                    <div className="rs-words">
                        {ordinal(3)}
                        <p className="rs-kicker caps">With ARC so far, in numbers</p>
                        <h2 className="display">
                            Nothing <em>gets lost</em>
                        </h2>
                        <p className="rs-line">
                            Every task, handoff and decision is a line in a file the next session reads.
                        </p>
                        <Link className="rs-cta display" href="/evidence">
                            See the evidence &rarr;
                        </Link>
                    </div>
                    <div className="rs-shot">
                        <Image
                            {...CAPTURES.results}
                            unoptimized
                            loading="lazy"
                            alt="The game's results after a song: a gig poster with the score on a record, and the chords played, bar by bar."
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
