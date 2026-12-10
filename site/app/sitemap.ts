import type { MetadataRoute } from 'next';
import { allProposals, evidence, versionPath, versionsOf } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

// Every menu page, and every text that opens in a window at its own address.
export default function sitemap(): MetadataRoute.Sitemap {
    const base = siteUrl(process.env);
    const paths = [
        '/',
        '/architecture',
        '/reviewer',
        '/evidence',
        '/changes',
        '/ringostar',
        ...versionsOf('arc').map(versionPath),
        ...versionsOf('reviewer').map(versionPath),
        ...allProposals().map((p) => `/proposals/${p.id}`),
        ...evidence().sessions.map((s) => `/sessions/${s.id}`),
    ];
    return paths.map((path) => ({ url: `${base}${path === '/' ? '' : path}` }));
}
