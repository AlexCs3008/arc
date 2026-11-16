# Site references for the fine tuning · 2026-11-16

Asked by the founder before the fine tuning of the website: look at well designed sites, some
with 3D, and say what to take from them. The founder's aims: a lighter theme with colourful but
matte colours; a site that tells a story instead of selling a product; less vertical scrolling
and more sideways movement; long text replaced by short text with pictures; pop-ups in place of
links that send the reader away.

Labels: **[O]** observed, **[D]** derived, **[I]** inferred, **[U]** unknown.

## How this was done

- Fifteen sites were opened in headless Chrome at 1440 by 900 on 2026-11-16 and screenshotted at
  the top and after two scrolls. Six of them were then measured in the page: how many SVG and
  canvas elements, which canvas contexts, which fonts, the most used colours, the scripts loaded.
- Two web searches for lists of award sites returned list pages without usable detail, so the
  candidates came from sites already known for explaining technical subjects well. **[O]**
- The screenshots are not kept in the repo. Nothing was copied from any site; only how they are
  built and what they look like was noted.
- REA was not needed: the same facts came from a short script that reads the open page.
- Not looked at: any site on a phone; any site's behaviour past the third scroll; sites behind a
  sign-up (growth.design showed a sign-up wall) or a long loading screen (lusion.co, atmos.leeroy.ca).

## The references worth using

### 1. makingsoftware.com: the closest match for ARC's layers
- **[O]** Off-white page (251, 251, 251), one ink colour (19, 66, 255) in four tints, a serif for
  reading and a pixel mono face for labels.
- **[O]** The lead picture is an exploded drawing: a floppy disk pulled apart into its layers, each
  layer named by a short mono label with an arrow. Small numbered figures (FIG_001, FIG_002) sit
  beside two or three sentences of text each.
- **[O]** No canvas and no 3D library: 45 SVG elements with 698 nodes, on Next.js. The whole page
  is 328 KB.
- **[O]** Its table of contents shows each chapter's word count and which chapters are not written
  yet.
- **[D]** ARC's six plates are the same kind of picture. A drawn, labelled, exploded view on a light
  page reads better than glass plates glowing on black, and labels drawn as part of the figure
  cannot be cut off by the edge of a 3D canvas (the home page bug).
- **[I]** Showing what is unwritten suits a project that is still going: the reader sees it is in
  progress.

### 2. ciechanow.ski (Mechanical Watch): 3D on a light page, and colour that carries meaning
- **[O]** Light grey page (248, 248, 248), dark grey text, and six matte colours: blue (69, 144,
  206), mustard (211, 168, 50), red (231, 91, 85), teal (75, 175, 167), green (109, 156, 55),
  purple (171, 112, 182).
- **[O]** Each colour belongs to one part. The word "spring" in the text is mustard and so is the
  spring in the 3D figure; "mass" is red and so is the block.
- **[O]** The 3D is flat-shaded solid colour with a thin dark outline, no glass, no glow. Every
  figure has one control (a slider or a drag) and sits between two short paragraphs.
- **[O]** 93 canvases (WebGL 2 and 2D), hand-written, two script files, no library. The page is
  very long: about 83 screens.
- **[D]** This is the answer to "colourful but matte": one fixed colour per thing, used in the text
  and in the figure alike. For ARC: one colour per layer, used on its plate, its files, its word in
  the text and its rows in the history.
- **[D]** Take the palette idea and the figure style; do not take the length.

### 3. samwho.dev (Load Balancing): the cheapest way to make text visual
- **[O]** Key nouns in the text carry a small coloured shape that matches the object in the figure
  below ("requests" green dot, "server" grey square, "dropped" orange dot).
- **[O]** Figures are small panels with a play button and a speed slider. The page offers a light
  and a dark theme with a switch. One script file, 104 KB.
- **[D]** The same device works for ARC's vocabulary: founder, agent, file, proposal, version each
  get a shape and a colour, so a new reader learns the words by seeing them.

### 4. ncase.me/trust (The Evolution of Trust): a story told one screen at a time
- **[O]** The whole piece fits one screen (page height equals the window height). The reader moves
  forward with a button, slide by slide; it says at the start how long it takes ("playing time:
  30 min").
- **[O]** White page, hand-drawn black line, two accent colours.
- **[D]** This is the model for "less vertical, more sideways": a short guided tour of five to seven
  screens, each with one idea and one picture, moved by buttons, arrow keys or a swipe.
- **[I]** Saying the length up front ("a two minute tour") makes a reader more willing to start.

### 5. increment.com: matte colour and a sideways rail
- **[O]** Page grey (242, 242, 242) with muted blue (76, 112, 177), coral (239, 118, 110), violet
  (112, 122, 237) and green (83, 168, 142); serif headlines; flat illustration.
- **[O]** The issues sit on a horizontal rail at the top (16 Reliability, 17 Containers, 18 Mobile,
  19 Planning); the current one is large and the others faded to the sides.
- **[D]** ARC's versions can use the same rail: v0.1, v0.2, v0.3 side by side, the current one in
  focus, the proposals between them. The history page already has a strip like this; it becomes
  the way to move, not only a summary.

### 6. posthog.com: pop-up windows as the way to read
- **[O]** The site is drawn as a desktop: matte beige (238, 239, 233), icons down the sides, and
  each piece of content opens as a window over the page with its own close button and scroll.
- **[O]** Flat colours with a hard edge: orange (247, 165, 1), purple (182, 42, 217), blue (47,
  128, 250). No canvas; 229 SVG elements.
- **[D]** This is the founder's pop-up idea done well. A window that opens over the page, scrolls
  inside itself and closes back to where the reader was is the right home for the full text of a
  version, a proposal, and one session's numbers.
- **[I]** The full desktop metaphor would be too much for ARC; the window is the part to take.

### 7. transformer-circuits.pub and metr.org: how research in public introduces itself
- **[O]** transformer-circuits.pub opens with two sentences that state the problem ("nobody really
  knows how they work internally") and then a dated list, newest first, each entry one line with a
  small picture. Warm off-white page (250, 249, 245).
- **[O]** metr.org states what it does in one sentence under its name and shows three pieces of
  work as cards, each led by a chart or a diagram.
- **[D]** Both say what is being studied before anything else. ARC's home page opens with a slogan
  ("Run every project like a small organization") and never says it is a study. The opening should
  be the question, in plain words, and then the newest finding.

## Looked at and set aside
- **pudding.cool, joshwcomeau.com, press.stripe.com, gumroad.com:** dark in this capture, or built
  around illustration that ARC does not have. **[O]**
- **distill.pub:** good writing about interactive articles, but the form is a 42 screen paper. **[O]**
- **lusion.co, atmos.leeroy.ca:** heavy 3D behind a loading screen or an "explore" gate; the
  opposite of easy to walk through. **[O]**

## What this suggests for ARC

1. **Light page, one colour per layer.** Off-white ground, dark grey text, six matte colours, each
   owned by one layer and used everywhere that layer appears. **[D]** from 2 and 5.
2. **Drawn figures before 3D.** Flat-shaded, outlined, labelled figures; 3D kept where turning the
   object teaches something (the architecture view), and drawn the same way. **[D]** from 1 and 2.
3. **A guided tour that moves sideways.** The home page becomes a short story in screens: the
   problem, the idea, how a change is made, what has been measured, what comes next. **[D]** from 4.
4. **A rail for versions.** Sideways movement through versions and proposals. **[D]** from 5.
5. **Windows for depth.** Full texts and single records open over the page. **[D]** from 6.
6. **Say it is a study, first.** One or two sentences with the question and the state of the work,
   and a visible sign of what is not done yet. **[D]** from 1 and 7.
7. **Vocabulary with shapes.** Each of ARC's nouns gets a shape and colour the first time it
   appears. **[D]** from 3.

## Unknown
- **[U]** Whether six matte colours on off-white pass the contrast audit that the current site
  passes; to be measured when the tokens are chosen.
- **[U]** How a sideways tour should behave on a phone and with reduced motion; to be decided in
  the plan and tested.
- **[U]** Whether the founder wants illustration drawn for the site, or only figures built from
  ARC's own structure.

## Sources
All opened 2026-11-16.
- https://www.makingsoftware.com/
- https://ciechanow.ski/mechanical-watch/
- https://samwho.dev/load-balancing/
- https://ncase.me/trust/
- https://increment.com/
- https://posthog.com/
- https://transformer-circuits.pub/
- https://metr.org/
- https://pudding.cool/ , https://www.joshwcomeau.com/ , https://press.stripe.com/ ,
  https://gumroad.com/ , https://distill.pub/2020/communicating-with-interactive-articles/ ,
  https://lusion.co/ , https://atmos.leeroy.ca/
