import { Fragment, type ReactNode } from 'react';

// `code` and **bold**, the only inline markdown the architecture quotes use.
export function inline(text: string): ReactNode {
    return text
        .split(/(`[^`]+`|\*\*[^*]+\*\*)/)
        .map((part, i) =>
            part.startsWith('`') ? (
                <code key={i}>{part.slice(1, -1)}</code>
            ) : part.startsWith('**') ? (
                <strong key={i}>{part.slice(2, -2)}</strong>
            ) : (
                <Fragment key={i}>{part}</Fragment>
            ),
        );
}
