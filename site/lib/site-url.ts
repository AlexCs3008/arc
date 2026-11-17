// The site's public address, used for share cards, robots.txt and the sitemap (W6, D-018).
// Vercel sets VERCEL_ENV and VERCEL_URL during its builds; a local build has neither.

type Env = Record<string, string | undefined>;

export function siteUrl(env: Env): string {
    if (env.SITE_URL) return env.SITE_URL.replace(/\/+$/, '');
    if (env.VERCEL_ENV === 'production')
        throw new Error('SITE_URL is not set for this production build; share cards would point nowhere.');
    if (env.VERCEL_URL) return `https://${env.VERCEL_URL}`;
    return 'http://localhost:3000';
}
