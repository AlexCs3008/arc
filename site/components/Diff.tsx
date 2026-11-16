import type { Version } from '@/lib/content';

export default function Diff({ diff, from }: { diff: NonNullable<Version['diff']>; from: string }) {
    return (
        <details className="diff">
            <summary>
                Changes from v{from}: {diff.added} lines added, {diff.removed} removed
            </summary>
            {diff.hunks.map((h) => (
                <pre key={`${h.fromLine}-${h.toLine}`}>
                    <span className="line gap">
                        @@ v{from} line {h.fromLine} @@
                    </span>
                    {h.lines.map((l, k) => (
                        <span key={k} className={`line ${l.op === '+' ? 'add' : l.op === '-' ? 'del' : ''}`}>
                            {l.op} {l.text}
                        </span>
                    ))}
                </pre>
            ))}
        </details>
    );
}
