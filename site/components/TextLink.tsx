'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useInWindow } from '@/components/Window';

// A link to a page of the site. Inside a window it replaces the window's entry in the history, so
// closing always returns to the page underneath.
export default function TextLink({
    href,
    className,
    children,
}: {
    href: string;
    className?: string;
    children: ReactNode;
}) {
    const inWindow = useInWindow();
    return (
        <Link href={href} className={className} replace={inWindow} scroll={!inWindow}>
            {children}
        </Link>
    );
}
