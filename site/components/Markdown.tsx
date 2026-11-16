import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { slug } from '@/lib/slug';
import { layerOfHeading, layerStyle } from '@/lib/site';
import { sessionIds } from '@/lib/content';
import TextLink from '@/components/TextLink';
import Sideways from '@/components/Sideways';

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
                            <TextLink href={href}>{children}</TextLink>
                        ) : (
                            <a href={href}>{children}</a>
                        ),
                    h2: ({ node, children }) => {
                        const layer = layerOfHeading(textOf(node));
                        return (
                            <h2
                                id={slug(textOf(node))}
                                className={layer === null ? undefined : 'layer-heading'}
                                style={layer === null ? undefined : layerStyle(layer)}
                            >
                                {children}
                            </h2>
                        );
                    },
                    h3: ({ node, children }) => <h3 id={slug(textOf(node))}>{children}</h3>,
                    h4: ({ node, children }) => <h4 id={slug(textOf(node))}>{children}</h4>,
                    code: ({ children }) =>
                        typeof children === 'string' && sessionIds.has(children) ? (
                            <TextLink href={`/evidence#s-${children}`}>
                                <code>{children}</code>
                            </TextLink>
                        ) : (
                            <code>{children}</code>
                        ),
                    input: ({ type, checked }) =>
                        type === 'checkbox' ? (
                            <span
                                className={`box${checked ? ' done' : ''}`}
                                role="img"
                                aria-label={checked ? 'Done:' : 'To do:'}
                            />
                        ) : null,
                    pre: ({ children }) => (
                        <Sideways label="Code">
                            <pre>{children}</pre>
                        </Sideways>
                    ),
                    table: ({ children }) => (
                        <Sideways label="Table">
                            <table>{children}</table>
                        </Sideways>
                    ),
                }}
            >
                {children}
            </ReactMarkdown>
        </div>
    );
}
