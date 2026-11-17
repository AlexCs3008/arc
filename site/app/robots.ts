import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site-url';

// The public site may be indexed (W6). Previews are protected and marked noindex by Vercel.
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/' },
        sitemap: `${siteUrl(process.env)}/sitemap.xml`,
    };
}
