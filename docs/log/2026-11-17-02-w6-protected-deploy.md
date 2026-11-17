# 2026-11-17 · W6.1 and W6.2: the site deployed to Vercel behind a login

- **Founder:** logged in to Vercel (`vercel login`); "arc-study is fine, implement W6.1 and W6.2".
- **Done:**
  - W6.1: Node 24 pinned; `site/.vercelignore` as an allowlist; `robots.txt` and `sitemap.xml`
    from `SITE_URL`; `lib/site-url.ts`, which stops a Vercel production build without `SITE_URL`.
    Tests for both, each shown failing once.
  - W6.2: project `arc-study` made from the CLI, `site/` linked, no Git connection. Protection
    set to all deployments through the API and read back before the first deploy. Framework set
    to Next.js after the dry run showed "Other". `SITE_URL` set for Production. First deploy
    from `site/`.
- **Verified:**
  - `scripts/check.sh` passes.
  - The dry run uploads 62 files from `app`, `components`, `content`, `lib` and four config files.
  - The build ran `next build` (99 pages) on Node 24.x.
  - Without a login, the project and deployment addresses redirect to Vercel's login.
  - Through `vercel curl`, five menu pages and a window of each kind return 200, and `robots.txt`
    and the share card use the live address. The sitemap lists 49 addresses, `/history` leads
    to `/changes`, and an unknown page returns 404.
- **Not verified:**
  - The deployed pages were not looked at in a browser; the Chrome extension was not connected.
  - Whether Standard Protection opens a `.vercel.app` production address; W6.3 checks it.
- **Judgment calls:**
  - `vercel link` wrote `site/.gitignore`. The root `.gitignore` already covers `.vercel` and
    `.env*`, so the duplicate was moved to the session's scratchpad.
  - `SITE_URL` was stored by Vercel as a sensitive variable, which cannot be read back; the
    live `robots.txt` shows its value.
  - The address is `arc-study-self.vercel.app`, the one Vercel assigned. A custom domain is
    still the founder's choice.
- **Next:** the founder looks at the protected site, then "Make the site public" (W6.3).
