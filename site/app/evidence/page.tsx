import type { Metadata } from 'next';
import Link from 'next/link';
import InkBird from '@/components/birds/InkBird';
import Sideways from '@/components/Sideways';
import { evidence } from '@/lib/content';
import { byAgent, groups, inWords, repeatability, reviewerRows, SCORES, type Group } from '@/lib/evidence';

export const metadata: Metadata = {
    title: 'Evidence',
    description:
        'Numbers from the first project run on ARC: what they show, what they cannot show yet, and the reviewer’s scores.',
};

const dollars = (n: number | null) => (n === null ? 'none' : `$${n.toFixed(2)}`);
const plain = (n: number | null) => (n === null ? 'none' : String(n));
const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

const METRICS: { label: string; value: (g: Group) => string }[] = [
    { label: 'Active minutes', value: (g) => plain(g.minutes) },
    { label: 'Prompts from the founder', value: (g) => plain(g.prompts) },
    { label: 'Tool calls', value: (g) => plain(g.toolCalls) },
    { label: 'Times the context filled up', value: (g) => plain(g.compactions) },
    { label: 'Cost', value: (g) => (g.costN ? `${dollars(g.cost)} (of ${g.costN})` : 'not recorded') },
];

export default function EvidencePage() {
    const project = evidence();
    const t = project.totals;
    const g = groups(project.sessions);
    const [before] = g;
    const agents = byAgent(project.sessions);
    const named = agents.filter((a) => a.agent !== 'general');
    const general = agents.find((a) => a.agent === 'general')?.n ?? 0;
    const reviewers = reviewerRows(project.reviews).map((r) => ({
        ...r,
        repeat: repeatability(project.reviews, r.version, r.model),
    }));
    const same = sum(reviewers.map((r) => r.repeat.same));
    const pairs = sum(reviewers.map((r) => r.repeat.pairs));
    const sessions = [...project.sessions].sort(
        (a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id),
    );
    const costs = sessions.map((s) => s.costUsd).filter((c): c is number => c !== null);

    return (
        <div className="wrap">
            <header className="page-head">
                <p className="eyebrow">Evidence · RingoStar</p>
                <h1>What one project&apos;s history shows, and what it cannot show yet.</h1>
                <p className="lede">
                    Numbers only, from RingoStar, the first project run on ARC: its saved conversations with
                    Claude Code and the session reviewer&apos;s scores of them. Nothing else from that project
                    is published.
                </p>
            </header>

            <section className="two-lists" aria-label="What the numbers show and cannot show">
                <div>
                    <h2>What this shows</h2>
                    <ul>
                        <li>
                            How the work was spread: {t.conversations} saved conversations, {t.beforeArc}{' '}
                            before ARC and {t.afterArc} with it; {t.agentRuns} of those were agent runs a
                            manager started.
                        </li>
                        <li>How long a conversation took and what it cost, as medians below.</li>
                        <li>
                            That the reviewer mostly agrees with itself: run twice on the same session, it
                            gave the same score {same} times in {pairs}.
                        </li>
                    </ul>
                </div>
                <div>
                    <h2>What it cannot show yet</h2>
                    <ul>
                        <li>
                            Whether ARC made the work better or cheaper. Only {inWords(before.n)}{' '}
                            conversations came before ARC, the work differed every time, and nothing was held
                            fixed.
                        </li>
                        <li>
                            Whether the reviewer is right. Its scores are a model&apos;s: a Claude model
                            grading work done by Claude. Only a few have been checked by a person so far.
                        </li>
                        <li>Whether any of it holds for other projects: all of it comes from one.</li>
                    </ul>
                </div>
            </section>

            <section className="tiles" aria-label="Totals">
                <div className="tile">
                    <InkBird bird="kingfisher" place="evidence" />
                    <span className="tile-value">{t.conversations}</span>
                    <span className="tile-label">saved conversations</span>
                    <span className="tile-note">
                        {t.beforeArc} before ARC and {t.afterArc} with it; {t.agentRuns} of those were agent
                        runs a manager started.
                    </span>
                </div>
                <div className="tile">
                    <span className="tile-value">{named.length}</span>
                    <span className="tile-label">agents at work</span>
                    <span className="tile-note">
                        {named.map((a) => `${a.agent} ${a.n}`).join(', ')}; and {general} general sessions
                        with no agent.
                    </span>
                </div>
                <div className="tile">
                    <span className="tile-value">{project.logEntries}</span>
                    <span className="tile-label">log entries</span>
                    <span className="tile-note">In the project&apos;s logs, before ARC and with it.</span>
                </div>
                <div className="tile">
                    <span className="tile-value">{t.reviews}</span>
                    <span className="tile-label">reviewer scorecards</span>
                    <span className="tile-note">{dollars(t.reviewCostUsd)} for all of them.</span>
                </div>
            </section>

            <section className="block wide-block" aria-labelledby="before-with">
                <h2 id="before-with">Before ARC and with it</h2>
                <p className="prose">
                    Medians per conversation. With {inWords(before.n)} conversations before ARC, these columns
                    describe; they do not compare. The work differed from one conversation to the next, and a
                    longer or costlier conversation is not a worse one. A manager&apos;s cost includes the
                    agent runs it started, which record none of their own. Active minutes leave out pauses of
                    five minutes or more; the context filling up means the conversation grew too long for the
                    model and was summarized.
                </p>
                <Sideways label="Before ARC and with it">
                    <table className="data">
                        <thead>
                            <tr>
                                <th scope="col">Median</th>
                                {g.map((x) => (
                                    <th key={x.key} scope="col">
                                        {x.label}
                                        <span className="n">n = {x.n}</span>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {METRICS.map((m) => (
                                <tr key={m.label}>
                                    <th scope="row">{m.label}</th>
                                    {g.map((x) => (
                                        <td key={x.key}>{m.value(x)}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>

            <section className="block wide-block" aria-labelledby="scores">
                <h2 id="scores">The reviewer&apos;s scores</h2>
                <p className="prose">
                    Mean score per reviewer version and model. Each score is a whole number from one to five;
                    a zero means the reviewer could not tell, or the score did not apply, and is left out. The
                    small number under each mean is how many scores it rests on.
                </p>
                <p className="prose callout">
                    The means move from one version to the next because the reviewer&apos;s rules changed, not
                    because the work changed: the versions scored mostly the same sessions. Read a column as a
                    test of the reviewer, not of ARC.
                </p>
                <Sideways label="The reviewer's scores">
                    <table className="data">
                        <thead>
                            <tr>
                                <th scope="col">Reviewer</th>
                                {SCORES.map((s) => (
                                    <th key={s.key} scope="col">
                                        {s.label}
                                    </th>
                                ))}
                                <th scope="col">Same score twice</th>
                                <th scope="col">Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviewers.map((r) => (
                                <tr key={`${r.version}-${r.model}`}>
                                    <th scope="row">
                                        <Link href={`/reviewer/${r.version}`} scroll={false}>
                                            v{r.version}
                                        </Link>
                                        , {r.model}
                                        <span className="n">
                                            {r.n} scorecards: {r.repeat.sessions} sessions
                                            {r.repeat.twice > 0
                                                ? r.repeat.twice === r.repeat.sessions
                                                    ? ', each twice'
                                                    : `, ${r.repeat.twice} of them twice`
                                                : ', once each'}
                                        </span>
                                    </th>
                                    {SCORES.map((s) => {
                                        const m = r.means[s.key];
                                        return (
                                            <td key={s.key}>
                                                {m ? m.mean.toFixed(1) : 'none'}
                                                {m && <span className="n">n = {m.n}</span>}
                                            </td>
                                        );
                                    })}
                                    <td>
                                        {r.repeat.pairs
                                            ? `${r.repeat.same} of ${r.repeat.pairs}`
                                            : 'not run twice'}
                                    </td>
                                    <td>{dollars(r.cost)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>

            <section className="block wide-block" aria-labelledby="all">
                <h2 id="all">Every conversation</h2>
                <p className="prose">
                    {cap(inWords(sessions.length))} conversations together:{' '}
                    {sum(sessions.map((s) => s.activeMinutes))} active minutes,{' '}
                    {sum(sessions.map((s) => s.founderPrompts))} prompts from the founder,{' '}
                    {sum(sessions.map((s) => s.toolCalls))} tool calls, and {dollars(sum(costs))} where the
                    cost was recorded ({costs.length} of {sessions.length}). Open any one for its numbers and
                    its scores, oldest first.
                </p>
                <ul className="session-chips">
                    {sessions.map((s) => (
                        <li key={s.id}>
                            <Link
                                href={`/sessions/${s.id}`}
                                scroll={false}
                                className={`session-chip${s.arc ? '' : ' before'}`}
                            >
                                <code>{s.id}</code>
                                <span>{s.agent ?? 'general'}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
