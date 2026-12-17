import type { Metadata } from 'next';
import Link from 'next/link';
import InkBird from '@/components/birds/InkBird';
import { ReviewerFigure } from '@/components/Figures';
import { allProposals, currentVersion, evidence, versionPath, versionsOf } from '@/lib/content';
import { inWords, repeatability, SCORES } from '@/lib/evidence';
import { rubric } from '@/lib/reviewer';

export const metadata: Metadata = {
    title: 'The reviewer',
    description:
        'The session reviewer: a second model that scores a finished working session, what it sees, what it costs and its limits.',
};

const ANSWERS = [
    { key: 'askedVsDelivered', label: 'Asked and delivered' },
    { key: 'biggestLoss', label: 'Biggest loss' },
    { key: 'oneChange', label: 'One change' },
];

const MODEL: Record<string, string> = { sonnet: 'Claude Sonnet', haiku: 'Claude Haiku', opus: 'Claude Opus' };
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export default function ReviewerPage() {
    const current = currentVersion('reviewer');
    const all = versionsOf('reviewer');
    const words = rubric(current.text);
    const purpose = current.text.replace(/\s+/g, ' ').match(/The purpose is[^.]*\./)?.[0];
    const project = evidence();
    const reviews = project.reviews;
    const models = [...new Set(reviews.map((r) => r.model))];
    const versionsOfModel = (m: string) => [
        ...new Set(reviews.filter((r) => r.model === m).map((r) => r.reviewerVersion)),
    ];
    const everywhere = models.filter((m) => versionsOfModel(m).length === all.length);
    const some = models.filter((m) => !everywhere.includes(m));
    const keys = [...new Set(reviews.map((r) => `${r.reviewerVersion}|${r.model}`))];
    const repeats = keys.map((k) => {
        const [version, model] = k.split('|');
        return repeatability(reviews, version, model);
    });
    const same = sum(repeats.map((r) => r.same));
    const pairs = sum(repeats.map((r) => r.pairs));
    const perReview = project.totals.reviewCostUsd / project.totals.reviews;
    const toReviewer = allProposals().filter((p) => p.appliedIn?.product === 'reviewer').length;

    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">The reviewer · v{current.version}</p>
                <h1>How a session is checked.</h1>
                <p className="lede">
                    After a working session, a second model reads a summary of it and scores how the work
                    went. The scores are stored, so sessions can be compared over months, and so a change to
                    ARC can be judged by them.
                </p>
                <InkBird bird="owl" place="reviewer" line />
            </header>

            <section className="split">
                <div>
                    <h2>What it is</h2>
                    <p>
                        A fixed set of instructions given to a Claude model. It reads one finished session,
                        scores it {inWords(SCORES.length)} ways and answers {inWords(ANSWERS.length)}{' '}
                        questions in words, each with the lines of the session it rests on.
                    </p>
                    {purpose && <blockquote className="quote">{purpose}</blockquote>}
                    <p className="muted">From its own instructions, v{current.version}.</p>
                </div>
                <ReviewerFigure />
            </section>

            <section className="two-lists" aria-label="What the reviewer sees and cannot see">
                <div>
                    <h2>What it sees</h2>
                    <ul>
                        <li>
                            A summary of the session made by a script: numbers counted from the saved
                            conversation, everything the founder typed, what the agent wrote (long messages
                            cut), and each tool call in one line, marked ok or failed.
                        </li>
                        <li>Which files the agent owns, copied from the project&apos;s list of agents.</li>
                        <li>
                            In a manager&apos;s session, each agent run as a block: the task it was given and
                            the report it handed back.
                        </li>
                    </ul>
                </div>
                <div>
                    <h2>What it cannot see</h2>
                    <ul>
                        <li>The code itself, or whether it works beyond the checks that ran.</li>
                        <li>The whole conversation: long messages reach it shortened.</li>
                        <li>
                            What an agent run actually did, only what it reported. In its own words, a claim
                            in a report is a claim, not a check.
                        </li>
                        <li>Anything the founder meant but did not type.</li>
                    </ul>
                </div>
            </section>

            <section className="block wide-block" aria-labelledby="scores">
                <h2 id="scores">Its {inWords(SCORES.length)} scores</h2>
                <p className="prose">
                    Each is a whole number from one to five, or zero when the summary does not let it tell or
                    the score does not apply. Each comes with one sentence of evidence. In its own words:
                </p>
                <dl className="score-list">
                    {SCORES.map((s) => (
                        <div key={s.key}>
                            <dt>{s.label}</dt>
                            <dd>{cap(words[s.key] ?? '')}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="block wide-block" aria-labelledby="answers">
                <h2 id="answers">Its {inWords(ANSWERS.length)} answers</h2>
                <dl className="score-list">
                    {ANSWERS.map((a) => (
                        <div key={a.key}>
                            <dt>{a.label}</dt>
                            <dd>{cap(words[a.key] ?? '')}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="two-lists" aria-label="Model, cost and limits">
                <div>
                    <h2>Which model, and what it costs</h2>
                    <ul>
                        <li>
                            {[
                                ...(everywhere.length
                                    ? [
                                          `${everywhere.map((m) => MODEL[m] ?? m).join(' and ')} on every version so far`,
                                      ]
                                    : []),
                                ...some.map((m) => `${MODEL[m] ?? m} on v${versionsOfModel(m).join(', v')}`),
                            ].join('; ')}
                            .
                        </li>
                        <li>
                            {project.totals.reviews} scorecards for ${project.totals.reviewCostUsd.toFixed(2)}{' '}
                            in all, about ${perReview.toFixed(2)} each.
                        </li>
                    </ul>
                </div>
                <div>
                    <h2>Its limits</h2>
                    <ul>
                        <li>It is a model: these are its scores, not the founder&apos;s.</li>
                        <li>A Claude model is grading work done by Claude.</li>
                        <li>
                            Run twice on the same session, it gave the same score {same} times in {pairs}.
                        </li>
                        <li>
                            Its rules have changed {inWords(all.length - 1)} times, through{' '}
                            {inWords(toReviewer)} proposals, so scores from different versions do not compare.
                        </li>
                        <li>So far it has scored sessions from one project only.</li>
                    </ul>
                </div>
            </section>

            <section className="block wide-block" aria-labelledby="versions">
                <h2 id="versions">{cap(inWords(all.length))} versions</h2>
                <div className="cards">
                    {[...all].reverse().map((v) => (
                        <Link key={v.version} className="card" href={versionPath(v)} scroll={false}>
                            <p className="eyebrow">
                                v{v.version} · {v.date}
                                {v.current ? ' · current' : ''}
                            </p>
                            <h3>{v.title}</h3>
                            <p>Read the full text</p>
                        </Link>
                    ))}
                </div>
                <p className="prose">
                    <Link href="/changes">Why each version changed</Link>
                </p>
            </section>
        </div>
    );
}
