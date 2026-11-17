'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MENU } from '@/lib/site';

const owns = (href: string, path: string) =>
    href === '/'
        ? path === '/'
        : path === href ||
          path.startsWith(`${href}/`) ||
          (href === '/changes' && (path.startsWith('/arc/') || path.startsWith('/proposals/'))) ||
          (href === '/evidence' && path.startsWith('/sessions/'));

export default function Menu() {
    const path = usePathname();
    return (
        <ul className="menu">
            {MENU.map((m) => (
                <li key={m.href}>
                    <Link href={m.href} aria-current={owns(m.href, path) ? 'page' : undefined}>
                        <span className="long">{m.label}</span>
                        <span className="short">{m.short}</span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
