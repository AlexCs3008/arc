import type { Metadata } from 'next';
import Link from 'next/link';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { currentVersion } from '@/lib/content';
import './globals.css';

export const metadata: Metadata = {
    title: { default: 'ARC', template: '%s · ARC' },
    description: 'A way of running any software project with Claude Code as a small organization.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    const arc = currentVersion('arc');
    return (
        <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
            <body>
                <header className="site-header">
                    <nav className="wrap" aria-label="Main">
                        <Link href="/" className="mark">
                            ARC
                        </Link>
                        <Link href="/architecture">Architecture</Link>
                        <Link href={`/arc/${arc.version}`}>Read ARC</Link>
                        <Link href="/history">History</Link>
                    </nav>
                </header>
                <main>{children}</main>
                <footer className="site-footer">
                    <div className="wrap">
                        ARC v{arc.version}. Every page is generated from ARC&apos;s published files; nothing
                        else from the project is read.
                    </div>
                </footer>
            </body>
        </html>
    );
}
