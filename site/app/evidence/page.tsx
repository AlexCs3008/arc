import type { Metadata } from 'next';
import Link from 'next/link';
import Sideways from '@/components/Sideways';
import { evidence } from '@/lib/content';
import { byAgent, groups, inWords, reviewerRows, SCORES, type Group } from '@/lib/evidence';

export const metadata: Metadata = {
    title: 'Evidence',
    description:
        'Numbers from the first project run on ARC: its conversations with Claude Code and the reviewer’s scores.',
};

const dollars = (n: number | null) => (n === null ? 'none' : `$${n.toFixed(2)}`);
const plain = (n: number | null) => (n === null ? 'none' : String(n));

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
    const reviewers = reviewerRows(project.reviews);
    const named = agents.filter((a) => a.agent !== 'general');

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

            <section className="tiles" aria-label="Totals">
                <div className="tile">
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
                    <span className="tile-note">{named.map((a) => a.agent).join(', ')}.</span>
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
                    agent runs it started, which record none of their own.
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

            <section className="block wide-block" aria-labelledby="who">
                <h2 id="who">Who did the work</h2>
                <Sideways label="Who did the work">
                    <table className="data narrow-table">
                        <thead>
                            <tr>
                                <th scope="col">Agent</th>
                                <th scope="col">Conversations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {agents.map((a) => (
                                <tr key={a.agent}>
                                    <th scope="row">{a.agent === 'general' ? 'general session' : a.agent}</th>
                                    <td>{a.n}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>

            <section className="block wide-block" aria-labelledby="scores">
                <h2 id="scores">The reviewer&apos;s scores</h2>
                <p className="prose">
                    Mean score per reviewer version and model, on its scale of one to five. A zero means the
                    reviewer could not tell, or the score did not apply, and is left out; the small number
                    under each mean is how many scores it rests on. The reviewer is a model: these are its
                    scores, not the founder&apos;s. Some sessions were reviewed more than once, to test
                    repeatability.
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
                                <th scope="col">Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviewers.map((r) => (
                                <tr key={`${r.version}-${r.model}`}>
                                    <th scope="row">
                                        <Link href={`/reviewer/${r.version}`}>v{r.version}</Link>, {r.model}
                                        <span className="n">{r.n} scorecards</span>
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
                                    <td>{dollars(r.cost)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>

            <section className="block wide-block" aria-labelledby="all">
                <h2 id="all">Every conversation</h2>
                <p className="prose">All {project.sessions.length}, oldest first.</p>
                <Sideways label="Every conversation">
                    <table className="data">
                        <thead>
                            <tr>
                                <th scope="col">Id</th>
                                <th scope="col">Started</th>
                                <th scope="col">Agent</th>
                                <th scope="col">ARC</th>
                                <th scope="col">Started by</th>
                                <th scope="col">Minutes</th>
                                <th scope="col">Prompts</th>
                                <th scope="col">Tool calls</th>
                                <th scope="col">Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[...project.sessions]
                                .sort((a, b) => a.start.localeCompare(b.start) || a.id.localeCompare(b.id))
                                .map((s) => (
                                    <tr key={s.id} id={`s-${s.id}`}>
                                        <th scope="row">
                                            <code>{s.id}</code>
                                        </th>
                                        <td>{s.start}</td>
                                        <td>{s.agent ?? 'general'}</td>
                                        <td>{s.arc ? 'yes' : 'no'}</td>
                                        <td>{s.parent ? <code>{s.parent}</code> : 'the founder'}</td>
                                        <td>{s.activeMinutes}</td>
                                        <td>{s.founderPrompts}</td>
                                        <td>{s.toolCalls}</td>
                                        <td>{dollars(s.costUsd)}</td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>
        </div>
    );
}
