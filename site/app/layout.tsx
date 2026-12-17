import type { Metadata } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Menu from '@/components/Menu';
import LayerMark from '@/components/LayerMark';
import { AUTHOR } from '@/lib/site';
import { siteUrl } from '@/lib/site-url';
import './globals.css';
import './notebook-preview.css';
import './notebook-3d.css';
import './notebook-paper.css';

const serif = localFont({
    src: '../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
    variable: '--font-serif',
    weight: '200 800',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl(process.env)),
    title: { default: 'ARC', template: '%s · ARC' },
    description:
        'An open study of AI coding agents at work: ARC runs a software project with Claude Code as a small organization, and a reviewer checks whether that helps.',
    openGraph: { type: 'website', siteName: 'ARC' },
    twitter: { card: 'summary_large_image' },
};

export default function RootLayout({
    children,
    modal,
}: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    // The site's look is the "lab notebook" (W9): the notebook-*.css files are written under this class.
    const look = ' notebook';
    return (
        <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}${look}`}>
            <body>
                <header className="site-header">
                    <nav className="wrap nav-row" aria-label="Main">
                        <Link href="/" className="brand">
                            <LayerMark />
                            ARC <small>an open study</small>
                        </Link>
                        <Menu />
                    </nav>
                </header>
                <main>{children}</main>
                {modal}
                <footer className="site-footer">
                    <div className="wrap">
                        <p>
                            ARC is studied in the open by {AUTHOR.name} (
                            <a href={AUTHOR.url} rel="author">
                                GitHub: {AUTHOR.github}
                            </a>
                            ).
                        </p>
                        <p>Built only from ARC&apos;s published files and the numbers of its reviews.</p>
                    </div>
                </footer>
            </body>
        </html>
    );
}
