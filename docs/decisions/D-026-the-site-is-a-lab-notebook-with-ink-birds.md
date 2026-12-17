# D-026 · 2026-12-17 · The site looks like a lab notebook, and its agents are ink birds
- **Why:** five reviewers of the site (roadmap W9) agreed that below its headlines it read as a
  generic app kit, beige and boxed, and that /ringostar was the one page with a look of its own.
  The founder saw a preview of a "lab notebook" look on two pages, asked for more "awe", chose
  ink birds for the agents over single brush marks, pure ink over washes, and an ink per bird
  over one ink for all, and after seeing it on the tour asked for it on the other pages and for
  the preview's switch to go.
- **Decision:**
  - The look of every page but /ringostar is the lab notebook: warm ink on paper, ruled lines
    in place of most boxes, the serif for long reading, sheets with an ink edge for what opens,
    figures on graph paper with a caption. It stays light and matte (D-015 stands).
  - Long texts open as sheets of paper; the tour turns like pages; /architecture is an ink
    drawing that can be turned, with names and lines shown on demand.
  - The agents are ink birds, each in one of the six layer inks: the quetzal is the guide and
    not a role; the heron the manager, the stork HR, the owl the reviewer, kingfisher, wren and
    swallow the role agents. The founder is a pencil line, never a bird.
  - A bird stands on plain paper, never over text or a control, moves only when the reader
    moves, is a still drawing with reduced motion, and is hidden from screen readers.
- **Consequences:**
  - D-015 said colour means a layer and nothing else. A bird's ink is a layer's ink without
    being a claim about that layer; that is the one exception.
  - The birds are generated: `scripts/site-birds/` writes `site/components/birds/ink/`, and a
    test fails when the two differ. A bird is changed in the generator, never by hand.
  - The notebook rules sit in `site/app/notebook-*.css` under the class `notebook`, which the
    layout always sets, over `globals.css`; the older drawing of /architecture is still in the
    code, unused. Merging and clearing them out is owed.
- **Supersedes / Superseded by:** narrows D-015 (the look) and D-017 (how /architecture is drawn); neither is replaced.
