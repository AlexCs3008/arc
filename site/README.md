# ARC website

Next.js, TypeScript, and three.js for the one 3D view (D-005, D-017). The site reads only `content/`, which
`scripts/site-content.mjs` generates from the files named in `allowlist.json` (D-012, D-014).

- Install: `npm --prefix site ci`
- Regenerate content after changing an allowlisted file: `node scripts/site-content.mjs`
- Run: `npm --prefix site run dev`, then open http://localhost:3000
- Check: `npm --prefix site run check` (types, lint, format, build, tests); `scripts/check.sh` runs it too.
- Live: https://arc-study-self.vercel.app (Vercel project `arc-study`, D-018).

## Deploying

Deploys run from this folder with the Vercel CLI; no Git repository is connected, so a push
deploys nothing. Only what `.vercelignore` allows is uploaded.

1. After changing an allowlisted file: `node scripts/site-content.mjs` (from the repo root).
2. `scripts/check.sh`, then commit.
3. `vercel` from `site/`: a preview, behind a Vercel login. Check it with `vercel curl <address>`.
4. `vercel --prod` from `site/`, only on the founder's word: the public site.

`SITE_URL` is set for Production on Vercel; a production build without it stops
(`lib/site-url.ts`). Protection is Standard Protection: the production address is public, every
other address needs a Vercel login. Lighthouse on the live site:
`LIGHTHOUSE_URL=https://arc-study-self.vercel.app node scripts/site-lighthouse.mjs`.

The RingoStar page (`app/ringostar/`, D-021) is one screen of three slides: `components/Deck.tsx`
is the sideways deck, `components/Relay.tsx` the list on its middle slide, `lib/showcase.ts` its
words and numbers, `public/ringostar/` its captures. Check it in a real browser after a build:
`node scripts/site-deck-check.mjs` (screenshots in `evals/local/deck/`).
Its numbers: `node scripts/ringostar-team.mjs <ringo_star> evals/ringostar/team.json`, then regenerate.

Where things are: `app/` the pages, with `app/@modal/` opening long texts in a window;
`components/` the tour, the drawn figures, the window and the 3D scene; `lib/content.ts` the only
reader of `content/`; `lib/site.ts` and `lib/story.ts` the text written for the site (author,
menu, layer colours and purposes, the proposals' plain lines). How it fits together:
`docs/ARCHITECTURE.md`, "The website".

The look is the lab notebook (W9, D-026). The layout loads, in this order, `app/globals.css` (tokens,
type, buttons, cards, header and footer), `tour.css` (the home tour, its figures, the page turn),
`reading.css` (reading pages, long texts, the window as a sheet), `architecture.css` (/architecture in
ink) and `pages.css` (changes, reviewer, evidence); `birds.css` (the ink birds) comes with the
birds, only on pages that have them.
The birds are generated: change them in `scripts/site-birds/`, then `node scripts/site-birds/build.mjs`.
