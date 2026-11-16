import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { slug } from '@/lib/slug';
import { sessionIds } from '@/lib/content';

interface MdNode {
    type: string;
    value?: string;
    children?: MdNode[];
    data?: { hName?: string; hProperties?: Record<string, string> };
}

interface HastNode {
    type: string;
    value?: string;
    children?: HastNode[];
}

const textOf = (node: HastNode | undefined): string =>
    !node ? '' : node.type === 'text' ? (node.value ?? '') : (node.children ?? []).map(textOf).join('');

const REMOVED = /(\[removed: [^\]]+\])/;

// Shows "[removed: reason]" (a redaction, D-012) in its own style.
function remarkRedactions() {
    const visit = (node: MdNode) => {
        if (!node.children) return;
        node.children = node.children.flatMap((child): MdNode[] => {
            if (child.type !== 'text' || !child.value || !REMOVED.test(child.value)) {
                visit(child);
                return [child];
            }
            return child.value
                .split(REMOVED)
                .filter(Boolean)
                .map((part) =>
                    REMOVED.test(part)
                        ? {
                              type: 'emphasis',
                              data: { hName: 'span', hProperties: { className: 'redacted' } },
                              children: [{ type: 'text', value: part }],
                          }
                        : { type: 'text', value: part },
                );
        });
    };
    return (tree: MdNode) => visit(tree);
}

export default function Markdown({ children }: { children: string }) {
    return (
        <div className="prose">
            <ReactMarkdown
                remarkPlugins={[remarkGfm, remarkRedactions]}
                components={{
                    a: ({ href, children }) =>
                        href?.startsWith('/') ? (
                            <Link href={href}>{children}</Link>
                        ) : (
                            <a href={href}>{children}</a>
                        ),
                    h2: ({ node, children }) => <h2 id={slug(textOf(node))}>{children}</h2>,
                    h3: ({ node, children }) => <h3 id={slug(textOf(node))}>{children}</h3>,
                    h4: ({ node, children }) => <h4 id={slug(textOf(node))}>{children}</h4>,
                    code: ({ children }) =>
                        typeof children === 'string' && sessionIds.has(children) ? (
                            <Link href={`/evidence#s-${children}`}>
                                <code>{children}</code>
                            </Link>
                        ) : (
                            <code>{children}</code>
                        ),
                    table: ({ children }) => (
                        <div className="table-scroll">
                            <table>{children}</table>
                        </div>
                    ),
                }}
            >
                {children}
            </ReactMarkdown>
        </div>
    );
}
