import { notFound } from 'next/navigation';
import TextLink from '@/components/TextLink';
import Sideways from '@/components/Sideways';
import { evidence } from '@/lib/content';
import { SCORES } from '@/lib/evidence';

const dollars = (n: number | null) => (n === null ? 'not recorded' : `$${n.toFixed(2)}`);

export function sessionLabel(id: string) {
    return `Conversation ${id} · its numbers`;
}

// One saved conversation from RingoStar: its numbers, who started it, and the reviewer's scores of it.
export default function SessionReader({ id }: { id: string }) {
    const project = evidence();
    const s = project.sessions.find((x) => x.id === id);
    if (!s) notFound();
    const runs = project.sessions.filter((x) => x.parent === s.id);
    const reviews = project.reviews.filter((r) => r.id === s.id);
    const rows: [string, string][] = [
        ['Started', s.start],
        ['Agent', s.agent ?? 'none (a general session)'],
        ['Run on ARC', s.arc ? 'yes' : 'no, before ARC'],
        ['Active minutes', String(s.activeMinutes)],
        ['Prompts from the founder', String(s.founderPrompts)],
        ['Tool calls', `${s.toolCalls}, of which ${s.toolErrors} failed`],
        ['Times the context filled up', String(s.compactions)],
        ['Files changed', String(s.filesChanged)],
        ['Commits', String(s.commits)],
        ['Cost', dollars(s.costUsd)],
    ];
    return (
        <>
            <header className="reader-head">
                <p className="eyebrow">RingoStar · a saved conversation</p>
                <h1>
                    <code>{s.id}</code>
                </h1>
                <p className="lede">
                    {s.parent ? (
                        <>
                            An agent run, started by the conversation{' '}
                            <TextLink href={`/sessions/${s.parent}`}>
                                <code>{s.parent}</code>
                            </TextLink>
                            .
                        </>
                    ) : (
                        'Started by the founder.'
                    )}
                </p>
            </header>
            <section className="block">
                <h2>Its numbers</h2>
                <Sideways label="Its numbers">
                    <table className="data kv">
                        <tbody>
                            {rows.map(([k, v]) => (
                                <tr key={k}>
                                    <th scope="row">{k}</th>
                                    <td>{v}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Sideways>
            </section>
            {runs.length > 0 && (
                <section className="block">
                    <h2>Agent runs it started</h2>
                    <p className="meta-row">
                        {runs.map((r) => (
                            <TextLink key={r.id} className="pill" href={`/sessions/${r.id}`}>
                                {r.agent} · {r.id}
                            </TextLink>
                        ))}
                    </p>
                </section>
            )}
            <section className="block">
                <h2>The reviewer&apos;s scores of it</h2>
                {reviews.length === 0 ? (
                    <p className="prose muted">Not reviewed.</p>
                ) : (
                    <Sideways label="The reviewer's scores of it">
                        <table className="data">
                            <thead>
                                <tr>
                                    <th scope="col">Reviewer</th>
                                    {SCORES.map((x) => (
                                        <th key={x.key} scope="col">
                                            {x.label}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {reviews.map((r) => (
                                    <tr key={`${r.reviewerVersion}-${r.model}-${r.run}`}>
                                        <th scope="row">
                                            v{r.reviewerVersion}, {r.model}, run {r.run}
                                        </th>
                                        {SCORES.map((x) => (
                                            <td key={x.key}>{r[x.key] ?? 'not scored'}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Sideways>
                )}
                <p className="prose muted">
                    Scores run from one to five; zero means the reviewer could not tell, or the score did not
                    apply. These are a model&apos;s scores, not the founder&apos;s.
                </p>
            </section>
        </>
    );
}
