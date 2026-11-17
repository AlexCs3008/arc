# ARC website

Next.js, TypeScript, and three.js for the one 3D view (D-005, D-017). The site reads only `content/`, which
`scripts/site-content.mjs` generates from the files named in `allowlist.json` (D-012, D-014).

- Install: `npm --prefix site ci`
- Regenerate content after changing an allowlisted file: `node scripts/site-content.mjs`
- Run: `npm --prefix site run dev`, then open http://localhost:3000
- Check: `npm --prefix site run check` (types, lint, format, build, tests); `scripts/check.sh` runs it too.

Where things are: `app/` the pages, with `app/@modal/` opening long texts in a window;
`components/` the tour, the drawn figures, the window and the 3D scene; `lib/content.ts` the only
reader of `content/`; `lib/site.ts` and `lib/story.ts` the text written for the site (author,
menu, layer colours and purposes, the proposals' plain lines). How it fits together:
`docs/ARCHITECTURE.md`, "The website".
