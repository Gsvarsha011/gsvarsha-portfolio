# G S Varsha · Portfolio V9

A scroll-driven hero: your name above a little blocky (Roblox-style) desk
scene, the name turning into your roles, and then a camera move over your
shoulder into the laptop, which opens onto your projects. Plain HTML, CSS and
JavaScript with no build step; three.js is vendored in `vendor/`. Only Manrope
loads from Google Fonts.

## Run it

Double-click `index.html`: it works straight from disk. The only difference
from a served page is that the thumbnails are left off the 3D laptop screen
while the camera flies in (browsers won't let WebGL use local image files);
the clickable panel at the end still shows them. To see it exactly as it will
be online, double-click **`Open V9.command`** (it starts a small local server
with caching off, so edits always show, and opens the page), or run it
yourself:

It serves the **`website` folder** (one level up); open
`/Portfolio%20V9/`:

```bash
python3 tools/serve.py 8793
```

Then open http://localhost:8793/Portfolio%20V9/

## Header

Your name (left) and the links (right) stay fixed at the top on every
screen. The links sit in a small paper pill with fully rounded ends; a sand
slab, also fully rounded, rests under the current section. From the projects
on (never over the hero; on a case study, once you scroll), a blur sits behind
them: strongest at the top and easing off downward in six layers under a light
paper tint, so it has no edge (`.dock__blur` in `css/base.css`, switched on by
`js/nav.js`). It's a layer of its own just before the header, not inside it:
the header has a `view-transition-name`, and that would stop a blur inside it
from seeing the page.

Work plays the scroll sequence to the projects, About scrolls to the About
section and Contact to the footer (its Connect links); none of them leave the
page.

On phones (760px and narrower) the right side is one rounded paper pill with
Resume and Menu (two strokes, the lower one short and terracotta, that cross
into an x as "Menu" rolls to "Close"). The menu is a small paper card that
opens right under the pill: Work, About and Contact in PP Fragment at 22px,
and Email and LinkedIn small at the foot; the page dims a little around it
(Esc, a link, a tap outside or scrolling closes it). The header's focus rings
show only for the keyboard (`data-input`, js/nav.js).

## The greeting (loading page)

On the first visit in a browser session (or any visit with `?hello`), the
hero opens on the bare paper, with no name, no desk and no nav, and greetings
roll through a one-line window where the name will be: Hello → வணக்கம் →
नमस्ते → Salut → Salve. As Salve rolls away, "G S Varsha" rises into its
place, the desk builds itself in (the rug, desk, chair, you, the MacBook,
then everything on the desk), and the nav fades in. Salve holds until the
desk is ready (at most 4s). Any key, click, tap or wheel skips to the end.
Never when arriving at a `#link`. Reduced motion: one still "Hello" and a
short fade.

Files: `js/loader.js`, the greeting styles in `css/hero.css`, the rule in
the `<head>` script of `index.html`. To see it again, open a new tab or add
`?hello` to the URL.

## The sequence

The hero is 460svh tall and its pin sticks for 360svh. The scroll plays
the timeline unevenly (`timeline()` in `js/hero.js`): the name and roles
quickly (~100svh to the middle of the hold), the camera and the lid with
more room (~260svh). Everything is a
function of scroll progress (eased slightly), so it also plays backwards.

| Progress | What happens |
| --- | --- |
| 0 | "G S Varsha" above the desk (the desk doesn't follow the mouse), and a "heyy!" bubble beside you once the desk is built: you at the desk, a closed silver MacBook Pro, a pink tumbler, a Galaxy S24 face down in a beige case, sticky notes, silver-and-brown over-ear headphones, cold coffee, a black notebook |
| 0.03 – 0.27 | The name rolls up and out; PRODUCT DESIGNER / UI UX DESIGNER roll in; a one-liner pops out of your head as a speech bubble, "Probably tweaking the padding right now." (two lines, in regular Manrope; it follows the head as the camera moves), and you wink while it's out |
| 0.27 – 0.40 | Hold |
| 0.40 – 0.48 | Roles and the one-liner leave |
| 0.46 – 0.66 | The camera swings round and up behind you |
| 0.62 – 0.88 | The lid opens as the camera flies into the screen |
| 0.885 – 0.91 | The projects carousel (`#work`) fades in exactly over the laptop screen, which already shows its opening view; the carousel takes over from there |
| 0.93 – 1 | Hold; then the pin releases to the footer |

"Work" in the nav (and the skip link) smooth-scrolls through the whole
sequence to the open laptop.

## Files

| Part | File |
| --- | --- |
| Tokens, nav, footer | `css/base.css`, `js/nav.js` |
| Hero layout, type, the project panel, responsive | `css/hero.css` |
| Sequence and render loop | `js/hero.js` |
| The greeting | `js/loader.js` |
| Projects carousel and its films | `js/projects.js`, `js/scenes.js`, `css/projects.css` |
| The cursor (home and case pages) | `js/cursor.js`, `css/cursor.css` |
| About, Toolkit, Beyond the pixels (story, tool cards, gallery, your character) | `css/about.css`, `js/about.js`, `buildCutout` in `js/scene.js` |
| The close and the footer | `js/outro.js`, `js/footer.js`, `css/outro.css` |
| Pins on a map, in the footer | `js/pins.js`, `js/foot-globe.js`, `js/world-land.js`, `css/outro.css`, `api/pin.js` |
| Badminton game (opened from the footer) | `js/rally-core.js`, `js/rally.js`, `css/rally.css` |
| The desk scene, camera path, drawn laptop screen | `js/scene.js` |
| Background gradient + grain (GLSL) | `js/shaders.js`, drawn by `js/paper.js` |

## After editing anything in `js/`

The page loads one file, `js/bundle.js`: `js/hero.js` and everything it
imports (three.js included) bundled into a plain script, which is what lets
it run from disk. After changing any file in `js/` (except `nav.js` and
`loader.js`, which load on their own), rebuild it from this folder:

```bash
npx esbuild@0.24.0 js/hero.js --bundle --format=iife --minify --target=es2020 --alias:three=./vendor/three.module.min.js --legal-comments=eof --outfile=js/bundle.js
```

## Sharing it as one file

`index.html` only points at `css/`, `js/`, `fonts/` and `assets/`, so a copy
sent on its own shows bare text. To send the site as a single file:

```bash
python3 tools/build-share.py
```

It writes `share/GS-Varsha-Portfolio.html` (about 2.3 MB) with every
stylesheet, script, the PP Fragment font and the project images inside it.
Rebuild it after any change. Nothing on the page links to the older portfolio
versions; the case-study links are empty until those pages exist.

## Projects

After the hero, `#work` is a vertical stack the page's scroll moves through
(`js/projects.js`, `css/projects.css`). The section is tall and its stage
sticks for one screen:

- **Centred:** "Selected work" centred at the top, well clear of
  the header, and under it the stack, centred and as large as the screen's
  height allows (16:9 on desktop, nearly square on phones). With the first
  project in focus there's no slim box above it, so the stack sits that much
  higher, right under the heading, and settles into the middle as the second
  comes in (`lift` in `boxAt`). The project in focus shows its name and kind
  as a white caption at the top left of its box, over a soft shade falling
  from the top edge of the picture (`.slot__label`, `.slot__media::before`). The words-and-arrow column on the left from the
  previous layout (`.work__info`, `.pinfo`, `.pbtn`) is still in the page but
  hidden, so it can come back.
- **The stack:** the project in focus is one large box playing
  its reel; the one before and the one after wait as slim frosted boxes above
  and below with just their name, kind and a tiny picture. The first view
  has only the large box and the slim one below; scroll on and the slim one
  grows into the large box as the large one shrinks into a slim box above
  (its picture pushing in a little as it shrinks). Sizes and places move
  linearly with the distance to the focus (`boxAt`), so the boxes always meet
  with the same gap.
- **Smooth:** what's drawn follows the scroll with a soft ease (`frame`), so
  a wheel's steps and a trackpad's jitter become one glide. When the scroll
  stops between two projects, the page glides to the nearer one, eased at
  both ends (`glideTo`); any new wheel, touch, key or press stops it.
- **Clicks:** the large box opens the case study. A small frosted circle with
  a right-facing arrow sits in its bottom right corner; on hover it opens into
  "View project →" and fills with terracotta. A
  slim box glides the stack to that project. ↑ ↓ move between projects too,
  and tabbing to a project brings it into focus.
- **The films** (`js/scenes.js`): each big box plays a short film of its
  project, built in code and set by `data-film` on its `.slot__media`. It
  fills the box edge to edge, no backdrop or window: the project's real
  screens follow one another (crossfading, a tall one scrolling slowly), a
  cursor moves and clicks real buttons, and a small card may float in.
  About 14 seconds, looping without a seam:
  - Craft: the cover, a click on "Watch one workflow run", the plan with
    the brief typing in ("Launch Tower B by Thursday."), then the
    before / after render with "6 outputs ready".
  - Spacture AI: its hero video, then the four alert states with a card
    climbing from 38% to 94% confidence, then a click on "Book a demo".
  - Flex Academy: a click on "Register for a free webinar", "Seat saved",
    then the numbers and the four stages scrolling by.
  - SpatialLite: map, master plan (Phase 1, then Explore), the buildings, a
    floor (View plan), the unit.
  The screens play on a 16 : 10 stage sized to cover the box (cropped at
  the edges where the box is another shape, as on phones), and everything
  on it is placed in the stage's own widths (`cqw`). Every movement is a Web
  Animation on one 14-second clock, so a film pauses and plays as a whole.
  To change one, edit `SCENES` in `js/scenes.js`: its screens (image,
  size, when it shows, how far a tall one scrolls), the cursor's stops (time,
  screen, where on that image as fractions, and when it clicks) and its
  cards. A box can still play a video file instead (`data-video`). Nothing
  builds until a project first comes into focus; only the one in focus
  plays, only while the section is on screen; with reduced motion the box
  keeps its still picture. The hero laptop's screen shows the stills.
- **Spatial Key** sits under frosted glass with a lock and opens the small
  card with Email and LinkedIn (`[data-keycard]`).
- **Slim cards are fully rounded** (half their height), their small picture
  too, concentric inside; the big box rounds off into that shape only as it
  becomes slim.
- **The laptop:** `paintWork` draws the stack's opening view onto the hero's
  3D laptop screen from the same geometry (`boxAt` at p = 0) and styles as
  the real stack: the heading, the large box with its picture, caption and
  arrow, and the slim box under it. The real stage fades in over it
  as the camera arrives, so the two match.
- **Phones:** the same stack under the heading, its big box nearly square;
  on the slim cards the kind sits under the name, in smaller type.
- **Reduced motion, or no WebGL:** a plain list of the projects, each picture
  with its name under it.
- `js/work-images.js` and `tools/make-work-images.py` were for the old
  curved gallery and are no longer used by the page.

### The case studies

`work/spacture-ai.html`, `work/spatiallite.html`, `work/craft.html` and
`work/flex-academy.html` (`css/case.css`, `js/case.js`; images in
`assets/work/`), all generated by `tools/make-cases.py`:

```bash
python3 tools/make-cases.py
```

Each project is a dictionary in `PROJECTS` there, with its facts, optional
links and its sections, each a list of blocks. The committed pages have
post-processed icons the generator doesn't make, so edit `work/*.html`
directly for small changes and keep `tools/make-cases.py` in step; run it
only for a new project, then re-apply the icons.

The layout is a quiet editorial page: one centred column, 960px at most
(`--story`), Manrope throughout, on a nearly white page (`--page`), no
frames or effects round the words.

- **Hero:** a quiet grey band across the page (`.cs-hero`): the trail
  ("Work / the project", a folder icon, Work links back to the home page's
  work), then the cover rising out of the band's bottom edge, rounded on
  top only. The band stays put and the rest of the page (`.cs-sheet`)
  slides up over it like a sheet of paper.
- **Cover:** the real opening screen (Spacture AI: its first screen with
  the background video). `cover=None` shows a slot for it instead.
- **Head**, under the band: the `facts` (My role, Team, Tools, and Company
  / Context / Audience) in a column on the left, beside the project and
  `kicker` in a small grey line, the `headline` (a plain sentence about
  what the work did) and the `intro` (two short paragraphs, first person),
  and an optional link ("View prototype ↗", underlined words). Under 900px
  the facts follow the intro, side by side. A fact set to `None` shows "To
  add" until you confirm it. The live site is a fact only when `live` is
  set; the Figma link only when `figma` is a real, shareable URL. `line`,
  the one-line summary, is the page's meta description.
- **Width:** on screens 1280px and wider the contents and the facts share a
  rail on the left and the story fills the rest, to the header's right
  edge. Narrower, the story is one centred column, 960px at most.
- **Sections** (`.cs-sec`): a hairline between each. A small grey label,
  the title (600, 26–34px), then its words under it, on the same left edge,
  kept to a reading width (40em); screens, carousels and diagrams run the
  full width. Stages inside a section (`split`) work the same way: a title,
  its line under it, then its screens. Words sit at 17px with a 1.75 line
  height; screens shown together (carousels, phone sets, `tallpair`,
  `annot_pics`, flows, funnels) share one soft grey panel; a single screen
  sits straight on the page. Flows keep their steps on one row, an arrow
  centred between each; under 900px they run in two columns without
  arrows. A screen's numbered notes sit with each number on its title's
  line. Nothing rises in or moves as it scrolls.
- **Contents:** on screens 1280px and wider, a small list in the left
  margin, sticky ("Contents", then each section in grey; the one being read
  is ink with a short line before it). Real anchor links; the current one is
  marked `aria-current="location"`. From 681 to 1279px there's no margin
  for it, so the story reads on its own. On phones (680px and narrower) it
  sits along the foot of the screen, in reach of a thumb: a solid bar, edge
  to edge, its links scrolling sideways, a soft sand slab under the current
  one that slides to the next like the header's (`.toc__slab`). It rises in
  once the story starts and sinks away before the next project
  (`.toc[data-shown]`, js/case.js).
- **Black and grey only:** nothing inside a case study is terracotta
  (`.case main` maps `--terra` to ink); the header and footer keep it.
- **Words still to come:** `tbd("what to write", kind)` leaves a dashed
  box on the page saying what goes there. Replace it with `prose`, `point`
  or `quote` once you have the words.
- **Next project** (`.next`), at the end, above the footer: a hairline,
  "Next project" in grey, the project's name large with an arrow (it slides
  right on hover), and what it is in grey. The order follows the home page
  and loops: SpatialLite → Spacture AI → Craft → Flex Academy → SpatialLite
  (Spatial Key has no case study). Names and kinds are in `KINDS` in
  tools/make-cases.py.
- **Blocks:** `lead`, `prose`, `point` (a bold one-line takeaway, then a
  line that explains it; never numbered), `quote` (what someone said, and
  who), `pull` (one sentence, said large across the page), `aims` (short
  statements, two to a row, a hairline above each), `split(heading, text)` (a stage
  heading that groups the screens after it, no label or number),
  `plate` (a real image), `duo`/`row3`, `labelled` (before / after), `annot` (a screen
  with numbered pins and notes; `annot_pics` spreads one set of notes over
  several screens, e.g. a desktop and a phone), `carousel` (screens that belong together, one at a time in a frame:
  round previous / next buttons on its edges, a count, and each screen's
  own caption under it; swipeable, and as wide as fits the screen's
  height), `board` (a run of a page's sections as a carousel, each captioned
  with its label and heading), `tallpair` (a tall screen on the right, wide ones stacked on the left, one frame and one caption, the columns sized so both sides match), `seq` (versions in order), `zoom` (a close-up), `flow`
  (a journey or a page's order: one quiet line of names, each with its
  question, a thin arrow between, no numbers or boxes), `funnel` (narrowing down, e.g. Flex Academy's
  segments to personas to one reader), and `ph`. `plate(..., narrow=True)` keeps a long page section to about half
  the column.
- **Motion & interactions:** SpatialLite, Spacture AI and Flex Academy have this
  section, before Learnings: `motion(rows)`, screen recordings in rows,
  each in its own frame with a one-line caption, muted and looping with no
  controls, as the reference case study shows them. A row's clips are
  sized by their ratios so they stand the same height whatever their shape
  (a phone-tall clip beside a wide one); on phones they stack. Files:
  `assets/work/<project>/motion/` (H.264 at 30fps, no wider than 1440px,
  a WebP first frame for each). `js/case.js` plays a clip only while it's
  on screen; with reduced motion they stay still, with controls. Craft has
  none for now.
- **Craft's screens** (`assets/work/craft/sections/`) are captures of the live
  site at 2× (phones at 3×), WebP, in the live page's order. Screens in one
  carousel share a shape: shorter ones are extended with their own edge
  pixels. The site opens an award popup for a new visitor, so dismiss it
  before capturing. The older JPGs and `mobile.png` in `assets/work/craft/`
  are no longer used. `phones()` sets phone screens side by side in one
  frame. A carousel's frame takes the shape of its tallest screen.
- **Flex Academy's screens** (`assets/work/flex-academy/sections/`) are cut from
  one 2× Figma export of the whole page, at the empty rows between sections,
  and grouped under the page's four steps. The hero is the cover.
- **Spatial Key** has no case study. Its locked card opens a small dialog over
  the projects (`[data-keycard]` in `index.html`, `js/projects.js`,
  `css/projects.css`): Email, with the subject filled in, LinkedIn, and the
  address as plain text. Addresses come from LINKS in `js/outro.js`.
- **Flex Academy's flows and phones:** "The three actions" shows where each
  first-screen button leads (`assets/work/flex-academy/flows/`, set with
  `phones(..., n=3)`; the strategy call's six screens are a carousel). "On a phone" uses `mockups()`: the phones in
  `assets/work/flex-academy/phones/` are cut out on transparency and sit
  straight on the page, with no frame.
- **Moving around:** a nav link or a contents link jumps straight to its
  section; `softJump` (`js/nav.js`) crossfades the two views. Pages dissolve
  into each other with a cross-document view transition (`css/base.css`), and
  the header stays still through it. Work stays selected on a case study, and
  `index.html#work` lands exactly where a click on Work does (`js/hero.js`).
  Case pages prefetch on hover and preload their cover. Browsers without view
  transitions simply jump.
- **Pairs of different shapes:** `duo(..., ratios=(a, b))` sizes the two
  columns so both screens, and both frames, end at the same height.
- **Spacture AI's first screen** is the Figma frame rebuilt in HTML
  (`spacture_hero()` in the generator, `css/spacture-hero.css`) over its
  background video, `assets/work/spacture-ai/hero.mp4` (sound track
  removed; plays muted and loops; a still for reduced motion). Every size is
  the frame's px x 0.05cqw, measured against the frame, so it scales like an
  image. The logo is Spacture's own (`logo.webp`), keyed out of the PDF. The original frame is in `incoming/spacture-ai/screens/`.
- **Spacture AI's homepage** is the Figma page exported as one PDF
  (`incoming/spacture-ai/pdf/frames.pdf`, 1280 pt wide), cut into its 20
  sections at 2x (`incoming/spacture-ai/sections/*.png`) and saved as WebP in `assets/work/spacture-ai/sections/`.
- **Boards:** `cardset` lays interface cards on a FigJam-style board
  (light grey, dot grid). Any text on a board is a sticky note: a yellow
  square for a group's name, a small blue one for a state (Closed, Open).
- **No side-by-side text:** paragraphs never sit in two columns next to
  each other; `split` takes one column only (the build stops otherwise), so
  write such text as `prose`.
- **Paired captions match:** the two captions in a `duo` must wrap to the
  same number of lines at full width. The build stops and names them when
  they don't (a one-line caption beside a three-line one looks unfinished),
  so shorten the longer one. Beside a phone screen, keep both to a title.
- **`ph`, placeholders for assets still to come** (Figma frames, FigJam
  exports, research): each is drawn at the asset's own shape, says what to
  add (e.g. "ADD FIGJAM EXPORT · User journey"), the suggested path (under
  `assets/case-studies/<project>/`) and whether it's required or optional,
  with a matching `ADD:` comment in the page. To fill one, add the image at
  that path and swap the `ph(...)` call for `plate(...)`.

The words rest on your V6 case-study copy, your own notes on each project,
the real screens and the source builds in your Portfolio folder. Design
reasoning is written as reasoning, never as a finding: nothing about
research, testing, metrics, dates, team or outcomes is invented, and each
page says what is still unvalidated. Roles and tools are as you confirmed
them; there are no timelines. Craft's
screens are captures of the live site (its award pop-up closed first);
`mobile.png` is four 390px captures of it, side by side. The home-card
thumbnails stay on the home page: no case study reuses its own thumbnail,
so SpatialLite's cover, journey screen and close-ups are `ph` slots that
say which screen goes in each.

SpatialLite is office work, so only a preview is published: Context, The
problem and The journey. After that the page says "This is a small preview
of my work. Get in touch to know more."; Get in touch opens a card in the
Spatial Key card's look with Email (subject filled in) and LinkedIn
(`[data-contact]`, `js/case.js`; addresses from LINKS in `js/outro.js`).
`preview_until="journey"` in `tools/make-cases.py` picks where it stops;
the sections after it stay in the generator, unpublished. The screens they
use are still plain files in `assets/`, so leave out of the upload any you
don't want reachable by address.

SpatialLite's screens never show the client's logo (only SpatialLite;
the other projects keep their own logos): `tools/swap-logo.js`
refills the logo's box from the pixels either side of it and writes LOGO
in its place, leaving the rest of the screen as it was. The originals stay
in `incoming/<project>/screens/`; the edited copies go in
`assets/work/<project>/` as WebP at the original's full size, so they stay
sharp on high-density screens. Where a logo is tilted, set in a particular face, or runs
across a whole panel, `tools/frame-edit.js` does the same with more
control: rotated text, any font, and a fill that rebuilds a panel's
ground row by row; with no edits it just saves a frame as WebP.

Spacture AI and Flex Academy were designed in Figma. The HTML files for
them in the Portfolio folder are Claude-made versions, not your design, so
their pages use none of it: every screen is a `ph` slot for a Figma frame,
and the words come only from what you said about each project. The older
captures in `assets/work/spacture/` and `assets/work/flex-academy/` came
from those HTML files and are no longer used.

Spacture's type and colour share one compact brand board, and it is not an
image: `sx_board()` in `tools/make-cases.py` sets each typeface with the
text styles set in it, then the ten colours, as live text and swatches on
Spacture's Background, styled by `css/spacture-system.css`. To change a
value, edit `SX_FAMILIES`, `SX_SCALE` or `SX_COLOURS`. The values come from
your screenshots of the Figma style panels (`incoming/spacture-ai/figma-styles/`);
the style and colour names were renamed to a standard system (Display,
Heading 1, Body; Neutral / Ink, Brand / Primary and so on). The research boards and
the old-iterations canvas are in `assets/work/spacture-ai/process/`,
cropped from your Figma screenshots in `incoming/spacture-ai/research/`
and `versions/`.

Spacture's homepage section shows only its key moments, in order; the
other sections are left to the prototype. The whole-page overview
(`assets/work/spacture-ai/full-page.webp`: the first screen and all 20
section frames, 600px wide, in four columns) is no longer shown, since it
repeated those moments; the file is kept in case it's wanted again.

**The footer** on the case studies is the home page's own, copied from
`index.html` each time the pages are generated (with the game). Its paper
and character come from `js/footer.bundle.js`, the footer without the hero;
after changing `js/footer.js`, `js/pins.js`, `js/foot-globe.js` or `js/scene.js`, rebuild it too:

```bash
npx esbuild@0.24.0 js/footer-entry.js --bundle --format=iife --minify --target=es2020 --alias:three=./vendor/three.module.min.js --legal-comments=eof --outfile=js/footer.bundle.js
```

The links from the gallery are in `CASES` at the top of `js/projects.js`.
The single-file share copy only holds the home page, so its case-study
links need the `work/` folder beside it.

## The type system

Every text size is a token in `css/base.css`, and `h1`, `h2`, `h3` and `body`
are set from them. Don't add a size: use one of these.

| Token | Desktop → phone | Used for |
|---|---|---|
| `--t-display` | 128 → 46 | the story's lines; the hero name has its own fitted size |
| `--t-h1` | 60 → 34 | case study names, where About's last line settles |
| `--t-h2` | 40 → 28 | section titles, the projects heading, pull quotes, the toolset line |
| `--t-h3` | 24 → 20 | card titles, stage headings |
| `--t-lead` | 20 → 17 | intro paragraphs |
| `--t-body` | 16 | body text |
| `--t-small` | 14 | captions, nav, buttons |
| `--t-label` | 12 | uppercase labels, small tags |

Not on the scale, on purpose: Spacture's rebuilt hero and brand board (`css/spacture-*.css`, their own design), type drawn on the project cards, and the × icons.

## About, Toolkit, Beyond the pixels

Three sections between the projects and the close (`css/about.css`,
`js/about.js`). The header's About link scrolls to the first one.

**About (`#about`)**: one scene that plays with the scroll (the stage is
sticky for about three screens; everything follows the scroll, so it also
plays backwards). The three statements take turns in the middle of the
screen, word by word; the last one rises to the top, smaller, as your
portrait comes up on its blob, your character (`buildCutout` in
`js/scene.js`) steps in beside it and waves, and a short paragraph appears.
Reduced motion: the statements and you, one under another.

- **Your photograph:** `assets/about/portrait-cut.webp`, cut out on a blob
  (`.meet__blob`). Once it's up it comes into focus: a fade in from a soft
  blur, settling from a touch larger (`.meet__photo.is-in` in
  `css/about.css`). It plays again each time you arrive. Reduced motion:
  just the photo.
- **The words:** `.meet__text` in `index.html`, a few short paragraphs; the first (`.meet__hey`) is the greeting, set larger.

**My toolset**: one sentence, centred, in four lines that stay four lines
with or without the logos (each line is a `.kit__row`; the type is as
large as fits the longest line): "I design in Figma and Framer, / think
with Claude, craft visuals in / Illustrator and Photoshop, build in /
Cursor and edit in Premiere Pro." The section's heading is there for
screen readers only. When it comes into view it plays by itself (about 2
seconds), once per visit (a reload or a new visit plays it again): the four
lines come out of a blur one after another, rising a touch; then, in
reading order, each logo's place opens, pushing the words apart, and the
logo pops into it with a small overshoot.

- The timing: `.kit.is-in` in `css/about.css` (lines are `--r`, logos
  `--c`, numbered by `initKit` in `js/about.js`).
- Edit the sentence in `.kit__line` (each logo is a
  `<span class="chip" data-chip>`, in sentence order).

- Logos are in `assets/tools/`: the app icons of the installed apps (Figma,
  Claude, Cursor, Photoshop, Illustrator), Adobe's own Premiere Pro mark,
  and the Framer mark drawn inline in `index.html`.
- Reduced motion or no JS: the sentence with its logos already in, nothing pins.

**Beyond the pixels**: the title and a line, then a bento of seven tiles
(`.bento`, `.tile`) in three columns, the middle one offset: the sides hold
two tall tiles each, the middle a short one over a taller poster, so they
all end level. Where each tile sits is `.tile--a` to `.tile--f` in
`css/about.css`; the row height is worked out from the width, so the tall
tiles stay a touch wider than tall at any size. It isn't full width (the
section is at most 1180px). Tablets: two offset columns; phones: still a
bento in two columns (the photograph tall beside the two posters, On repeat
across, drawings beside the second photograph). On tablets On repeat is a
tall tile so nothing leaves a gap. The
tiles rise in as they come into view. Each sits on a soft shadow with a fine
light edge (`.tile::after`). On hover the tile stays exactly where it is;
only its picture leans in a little. The picture tiles' labels (Photography, Graphic design, Art &
illustration) are plain text at the bottom left, no box, over a faint shade,
shown on hover or keyboard focus (always shown on touch screens, which can't
hover); On repeat has none.

- **Photography:** two tiles, the first two photographs; each opens the
  gallery at its own picture. The photographs are `<li>`s in
  `<ol data-source="photography">` (see the comment there), WebP files in
  `assets/beyond/photography/` (long edge 2000px). They were lightly
  adjusted for brightness, contrast and saturation where needed.
- **Artwork:** two tiles (tagged Poster), the first two pieces in
  `<ol data-source="artwork">`, WebP files in `assets/beyond/artwork/`.
- **The gallery:** one picture at a time over the page itself, softly
  blurred and a little darker (no solid backdrop), each at its own shape and
  about the same size as the others, inside the screen; with ← → and close;
  keys, swipe, Esc, focus kept inside and returned. It simply fades in and
  closes at once. An empty list shows numbered slots marked "to be added".
- **On repeat:** an ink tile with a record coming out of the side (it slides
  out and spins on hover). It opens the songs in a little player
  (`.songs`): dark and warm, the song playing on the left with its cover,
  the songs on the right, back, play/pause and next under them; on phones
  the cover sits small beside the song's name. Each song is a button in
  `.repeat__list` with its Apple Music id in `data-song` (the number after
  `?i=` in its music.apple.com link). It plays the song's Apple Music
  preview: about 30 seconds from the part Apple picks to show it off
  (usually the chorus), for anyone, no sign-in, fading in and out; then the
  next song plays, and after the last it stops. The sound starts straight
  from the click (Safari blocks it otherwise) (`initPlayer` in
  `js/about.js`, a plain `<audio>`). Each song carries its preview and
  cover in `data-preview` and `data-cover` (from Apple's song lookup, see
  the note in `index.html`), so nothing is looked up as the page runs.
  The page holds still behind them, and closing them pauses the song. It
  needs an internet connection. A playlist link is ready in `.repeat__link`
  (set `href`, remove `hidden`). After changing `js/about.js`, rebuild
  `js/bundle.js` (the command above).
- **Art & illustration:** a tile that opens its own gallery: three
  watercolours for now (an apple, a blood orange, a sailboat at sunset),
  `<li>`s in `<ol data-source="drawings">` with WebP files in
  `assets/beyond/drawings/`. The first is the tile's picture. Add more the
  same way.

## The close and the footer

After Beyond the pixels comes the footer, the liquid drop from the v5
footer redone in this palette (`js/outro.js`, `css/outro.css`):

- **The drop:** as you scroll in, a drop falls into place, swells, then
  spreads into the rounded panel, wobbling like a liquid and settling (a
  160-point outline morphing from drop to box, used as a clip-path). It
  follows the scroll through a damped spring, so it stays smooth at any
  speed and frame rate. Keyboard focus shows the whole panel at once.
- **The background:** the hero's own paper (the same shader as the hero:
  warm gradient, moving grain). **Hover:** a swoosh: the cursor leaves a
  short trail, and each point drags the colours along the way it was moving
  inside a soft streak, like a brush through wet paint; it fades within a
  second (`createSwooshPaper` in `js/footer.js`). On touch screens a
  finger dragged across the panel does the same, and a tap flicks a short
  swoosh out from where you touched.
- **The quote** (centred): “The details are not the details. They make the
  design.” — Charles Eames, in PP Fragment (upright; there is no italic cut),
  ink with the second line in terracotta; the attribution sits right under it.
- **Connect** (centred, below the quote): a round LinkedIn button, an
  "Email me" pill that shows gsvarsha11@gmail.com on hover and opens a new
  email to it, and a round Resume button.
- **You, meditating** (bottom left): the hero's blocky character,
  cross-legged on a floor cushion, eyes closed. It is still
  (`buildMeditator` in `js/scene.js`, drawn by `js/footer.js` only when
  something changes). Hover, focus or tap it and its eyes open, and a speech
  bubble pops out (tail pointing back at you, like the hero's): "You found
  me in my peaceful era." with "Explore my story again?", which scrolls back up to About.
  It stays open while the pointer moves into it; Esc or a tap elsewhere
  closes it. On phones a tap opens it straight away (a second tap closes
  it), and it rises above your head.
- **Bottom right:** "Fancy a rally?" with the pixel racket (hover swings
  it, click opens the game), and © 2026 G S Varsha · Portfolio below it.
- **Pins on a map** (`js/pins.js`): beside you on the floor, a little
  globe (`js/foot-globe.js`), a toy from your set, built and lit like you
  with its own soft shadow: a smooth matte ball with a muted sea and cream
  land drawn from the same coastlines as the map, tilted like a real one,
  on a small stand in the warm wood of your desk (a round foot, a short
  stem, a half ring). No words, an Easter egg: come close and it spins once
  and slows to a stop (screen readers hear "Where are you visiting from?
  Drop a pin on the map"). Without WebGL it shows a flat drawing of it.
  It opens the map (`[data-pins]`, a dialog), kept plain, like an
  instrument: a slim line of type above ("Where are you visiting from?",
  how many pins, a ×), the map edge to edge, and a slim line below (what to
  do next, the latitude and longitude under the cursor, − and +). The page
  behind doesn't scroll while it's open. The world is a field of small dots
  in your ink; pins are small terracotta dots. Hover or tap a pin and its
  name and month appear beside it as plain text, the way a printed map
  labels a town. Scroll, pinch, double-click or use − and + to zoom in on a
  country (the dots get finer as you go in), and drag to look around.
  Click your place and a small field opens right beside your pin: type
  your name and press Enter (Escape takes the pin back). On narrow screens
  the view is taller and zoomed in just enough to fill it, so you drag
  across the world. Keyboard: the map takes focus, the arrow keys move it,
  + and − zoom, and Enter drops your pin where the small cross is. Places
  are kept to one decimal (about ten kilometres), so a pin says roughly
  where, never exactly. Names are tidied and checked against a short list
  of rude words (`BLOCK`, in both files).
  - **The land** is `js/world-land.js`: a half-degree grid of the world
    from 80°N to 56°S, one bit per cell, made from Natural Earth's 1:50m
    land (public domain, via world-atlas). A cell counts as land if any land
    touches it, so coastal cities sit on the coast; each coastline is
    unwrapped across the 180° line before it's filled, so Russia's far east
    comes out whole. Checked against 34 places (cities on land, open seas
    empty).
  - **The shared map:** `api/pin.js`, a Vercel function with no
    dependencies, keeps the pins in Upstash Redis. To turn it on, add
    Upstash for Redis from the Vercel Marketplace (Storage) and connect it
    to this project (it sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`),
    then redeploy. Until then, or on a plain local server, each visitor sees
    only the pins they dropped, kept in their browser (`gs-pins` in
    localStorage). The function keeps the latest 5000, returns the latest
    1000, and lets one address drop a pin once a minute.
- Links live in `LINKS` at the top of `js/outro.js`. Resume takes its path
  from the header's Resume link, so it's right on every page. The resume
  is `assets/G-S-Varsha-Resume.pdf`: to update it, replace that file (same
  name). `RESUME_READY` in `js/nav.js` set to false brings back "soon". In
  the one-file share copy the PDF is packed inside, and Resume downloads it.
- Reduced motion: the panel is simply there; the paper and the character
  are still.

## The badminton game

`js/rally-core.js` (rules, physics, GS), `js/rally.js` (drawing, input, the
window), `css/rally.css`. One key: **Space** to hit (and serve); your player
moves forward and back on their own, so it's all timing. Your shot is chosen
for you.

The court is as large as the window allows (as wide as it can be, and as
tall as the room left after the title, score and buttons). On phones the
game takes the whole screen with a big Hit button; held upright the court
runs edge to edge and a line suggests turning the phone, and sideways the
court fills the height with the Hit button beside it.

Singles rules: rally scoring (the rally winner scores and serves); games to
21, won by two, capped at 30; the server serves from the right court on an
even score and the left on an odd one; a serve must land past the
opponent's short service line and inside the back line, or it's a fault;
one hit per side; lines are in.

Smashes: either player smashes on their own when a smash is on: the
shuttle is met overhead, at least `SMASH_HEIGHT` up (usually off a jump),
and no further than `SMASH_DEPTH` from the net. There's no smash key; your
legs jump for it only when the jump sets up a smash. GS takes about half
the smashes it's offered (`SMASH_GS`), and about one in five of its lifts
and clears falls short mid-court (`SHORT_LIFT`), which is your chance.

Balance: at typical human timing (±50 ms) GS wins about 51% of rallies and
**55% of games** (the visitor 45%). Sharper players win more: at ±30 ms
the visitor wins almost every game, and at ±70 ms almost none. GS's error
rate is fixed (about one shot in seven); turn `SHORT_LIFT` up to make GS
easier, down to make it harder. Mashing Space doesn't work. Tune with
`node tools/rally-sim.cjs "$PWD/js/rally-core.js" [timing-sigma] [games] [seed]`
(with `games`, it plays whole games and reports who won them).

## Changing things

- **Your avatar:** `LOOK` at the top of `js/scene.js` (skin, hair, shirt, pants). The shoulder-length hair is `longHair()` in the same file, shared by the desk, the About portrait and the footer's meditating pose.
- **Object colours:** `COL` in the same file.
- **Camera framing:** the keyframes `K` (stage 1, stage 2, side, over the
  shoulder) and `FOV_SCREEN`. The timeline is `T` in `scene.js` and the
  comments at the top of `hero.js`. Keep the two in step.
- **Projects:** edit the cards in `index.html`. The laptop screen draws
  itself from those same cards (name, category, thumbnail), so there is one
  place to change. The screenshots are in `assets/projects/`; case-study
  links go in `CASES` in `js/projects.js`.
- **Background:** `paperField` in `js/shaders.js` (lightness ramp) and
  `paperGrain` (the moving grain).

## Performance and accessibility

- The loop runs only while the hero is on screen and the tab is visible.
  The desk stops rendering once the project panel covers it. The paper
  renders at ~30 fps and 1 CSS px per pixel; shadows are 2048px (1024px on
  phones).
- **Reduced motion, no JS or no WebGL:** no pinning. The page is the name above
  a still desk, then the roles and introduction, then the projects, as
  normal content.
- The name is the `h1`; the roles, introduction and projects are real text
  and links. Project links can only be focused once the panel is visible
  (`inert` before that).

