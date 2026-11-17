# D-018 · 2026-11-17 · The site deploys from the CLI out of `site/`, protected until opened
- **Why:** the founder accepted the site as version 1 and asked for the deploy plan (W6). Vercel's
  documentation, read on 2026-11-17, says a new project's first deployment is always production,
  so the roadmap's "protected preview first" cannot be done with a preview. Connecting the GitHub
  repo would give Vercel the whole private repo and deploy production on every push to `main`;
  D-003 and the process need the founder's word before anything is public.
- **Decision:**
  - Deploys run with the Vercel CLI from `site/`. Only the files a `site/.vercelignore` allowlist
    names are uploaded. No Git repository is connected to the Vercel project.
  - The project is set to protect all deployments, production included, before the first deploy.
    The founder looks at it logged in to Vercel. Going public is switching protection to Standard
    Protection, which opens the production address and keeps previews behind a login.
  - Node 24 is pinned in `site/package.json`. `SITE_URL` is set for Production on Vercel.
- **Consequences:** Vercel never holds the repo, and a push never deploys. Each deploy is a
  command someone runs, and CI does not deploy. If the protection setting fails to read back
  before the first deploy, W6.2 stops; even then only allowlisted content would be exposed.
- **As built (2026-11-17):** project `arc-study`, address `arc-study-self.vercel.app` (the plain
  name was taken). The CLI made the project with no framework; it is set to Next.js on the
  project, not in a file. Public since 2026-11-17 with Standard Protection, which left the
  `.vercel.app` production address open as hoped.
- **Supersedes / Superseded by:** none. Refines W6 as first written in the roadmap (D-012, D-014).
