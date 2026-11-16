# ARC website

Next.js, React Three Fiber, TypeScript (D-005). The site reads only `content/`, which
`scripts/site-content.mjs` generates from the files named in `allowlist.json` (D-012, D-014).

- Install: `npm --prefix site ci`
- Regenerate content after changing an allowlisted file: `node scripts/site-content.mjs`
- Run: `npm --prefix site run dev`, then open http://localhost:3000
- Check: `npm --prefix site run check` (types, lint, format, build); `scripts/check.sh` runs it too.
