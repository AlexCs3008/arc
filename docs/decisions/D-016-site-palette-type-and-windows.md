# D-016 · 2026-11-16 · The site's palette, type and windows
- **Why:** D-015 left the palette to the build session and asked for long texts to open in a
  window with its own address. Phase F1 had to choose both.
- **Decision:**
  - **Palette:** off-white ground `#f5f2ea`, dark grey text `#25262b`, and six matte colours in
    layer order from cool to warm: 0 slate blue, 1 teal, 2 olive green, 3 mustard, 4 coral,
    5 plum. Each colour has a plain value for shapes and a darker "ink" of the same hue for text;
    every ink is at least 5:1 on the ground. The values live in `site/app/globals.css` and
    `site/lib/site.ts`.
  - **Type:** Newsreader, a serif, for headings and short lead text; Geist for body text and
    Geist Mono for labels. Newsreader is installed as `@fontsource-variable/newsreader` and
    served from the site itself, so the build needs no network.
  - **Windows:** a long text opens through a Next.js intercepted route in a `@modal` slot. A
    click inside the site opens it over the current page with the text's own address; a visit to
    that address opens the full page, so every link can be shared and the old pages still work.
    The window is a native `<dialog>`: Escape, its Close button and a click outside all go back
    one step in the browser history, which returns to the page and its scroll position. A link
    from one window to another replaces it, so closing always lands on the page underneath.
- **Consequences:** one new dependency (a font). Every text colour on the site is one of the
  tokens above, and Lighthouse's contrast audit checks them. The menu's "Changes" still points at
  `/history` until F4 renames the page.
- **Supersedes / Superseded by:** none.
