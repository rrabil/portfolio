---
name: sample-card-manager
description: Add, update, reorder, or re-image the sample/work cards on the portfolio site, and write or update the project story pages they open — the "A sampling of things I've shipped" cards on the home page and the category grids on the Work/samples page. Use this whenever Richard wants to add a new sample, swap or fix a thumbnail image, change a card's title/blurb/link/order, or asks things like "add a card for X," "the image for Y looks bad," "use this local file for the Z card," "update the samples page," or "write a story page for X." Covers the standard card and story page design, image sourcing (local file > blog featured image > PDF page render > live screenshot), the site's duotone thumbnail treatment, and card copy conventions — don't hand-roll any of this from scratch, it's already been worked out.
---

# Sample card manager

The Work/samples page (`docs/index.md`, ~25 cards across 4 categories) and the home page ("A sampling of things I've shipped," 12 cards) share one card design: a tinted tile or an image-left row on desktop, and always a row on mobile. The color comes from the card's section. That CSS already exists and works — never re-derive it. For a card, this skill is about the two things that actually change: **the thumbnail image** and **the data entry**. Some cards open a story page on this site, and that page has its own standard design. See "Story pages" below.

## Where things live

- Home page cards: `src/pages/index.js`, the `selected` list. It picks cards from `data.js` by position, so check the home page after you reorder a list there, and update `src/pages/home.md` to match.
- Samples page cards: `src/components/SampleGrid/data.js`, exported as `productDocs`, `developerDocs`, `reportsAndTraining` (the three groups under Technical Communication), `iaKm`, `aiKnowledge`, `careerCraft` (one array per grid on the page). The component that renders them is `src/components/SampleGrid/index.js` — don't touch it for a normal card change, it's just a renderer.
- Story pages: every other `.md` file in `docs/`. The layout around the text comes from `src/components/Story`. The labels beside the text come from `src/components/WorkTags`.
- Thumbnails: `static/img/samples/*.webp`, referenced as `/img/samples/<name>.webp` in the data.
- A card object has `meta`, `title`, `blurb`, `href`, `readLabel`, and usually `thumb`. A card for a story page has `page: true` instead of `readLabel`: the component writes "Read more" and opens it in the same tab. Links to files (`/files/...` PDFs on this site) need `internal: true` so the href gets run through `withBaseUrl`.

Read a few neighboring entries in whichever file you're editing before adding one — match the existing shape exactly rather than inventing new fields.

## Getting the thumbnail image

Every thumbnail is 960×640 (3:2), run through the site's duotone treatment, and saved to `static/img/samples/`. Use the bundled script for this — it's the exact process worked out and hand-verified across dozens of thumbnails, and reimplementing it from scratch just burns tokens re-deriving the same colors and crop logic:

```
python .claude/skills/sample-card-manager/scripts/make_thumbnail.py crop <source> <out-name>.webp [--top-frac N]
python .claude/skills/sample-card-manager/scripts/make_thumbnail.py pad  <source> <out-name>.webp
```

Run it from the root of this repo. It needs Python with Pillow (`pip install pillow`). `crop` top-crops to fill the frame (use this by default); `pad` scales the whole image to fit and letterboxes the gap in the site's pale ink-white tone (`--accent-contrast`, i.e. `HILITE` in the script) — use `pad` only when the source is an odd aspect ratio (a wide diagram, a square illustration) where cropping would cut off content that matters. If you're not sure which, ask — it's a real judgment call, not a formality. **Never fill empty space with black or with the accent teal** — both were tried in the thread this skill came from and rejected; the pale near-white is the standard.

**Exception: full color.** When the look of the work is the point of the card, such as a docs site that Richard designed, set `fullColor: true` on the card in `data.js` and save the screenshot in its own colors, without the script. Only the large pictures show those colors. The small ones in rows (the home page and phones) still get the tint. Keep this rare, because the tint is what makes the cards look like one set.

### Finding the source image — check these in order

1. **Ask if Richard has a local file first**, especially for anything with a lot of text/detail (diagrams, screenshots of software). A pasted image in chat is *not* usable directly — there is no way to save a chat attachment to disk, only to view it — so if he's shown you an image inline, the next message should ask for either a local path or a URL, not silently go hunt for something similar. Searching the web for a lower-res substitute when a local file is one message away wastes his time and your tokens. If he says a file's in a folder like Downloads, just check for it — it's usually there.
2. **If the card links to a blog post** (richardrabil.com or similar), default to that article's real featured image, not a screenshot of the page. Fetch the page and read `document.querySelector('meta[property="og:image"]')?.content` — that's almost always the actual featured/hero image WordPress or similar rendered for the post. If it's missing, wrong, or 404s (this happens — one article's og:image pointed to a dead meme link), fall back to the first substantial `<img>` inside the `<article>` body. When og:image gives you two plausible candidates (e.g. a plain table screenshot vs. a colorful chart figure from the same post), the more visually distinctive one usually makes the better thumbnail — but it's still worth a quick visual check before committing, since "distinctive" isn't always "correct."
3. **If the card links to a local PDF** you already have (a report, deck, design doc) and you need a specific page/figure rather than page 1, don't screenshot a PDF viewer — search the PDF's own text for a distinctive phrase from what you're looking for (character names, figure captions, section headings) using `pymupdf`/`fitz`, find the matching page index, and render that page directly at high zoom (`page.get_pixmap(matrix=fitz.Matrix(3,3))`). This is exact and high-resolution, unlike hunting through a screenshot.
4. **If the card links to a live web page** (docs site, SlideShare, etc.) and there's no local file or usable featured image, screenshot it yourself with headless Edge rather than the Browser-pane tool if that tool's screenshot is failing (a known intermittent issue — the pane can report "not displayed" even when navigation/JS-exec work fine):
   ```
   "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --window-size=W,H --screenshot=out.png "URL"
   ```
   For a specific section partway down a long/JS-heavy page, add `--virtual-time-budget=20000`+ and a generous `--window-size` height, then visually locate and crop the right region from the tall capture rather than guessing coordinates blind.
5. **Watch for two site-specific gotchas**: (a) some CDNs (SlideShare in particular) hotlink-block direct image URLs outside their own page context — if a direct fetch comes back blank/dark, screenshot the *page itself* (which sends the right referrer) and crop the slide out of that instead; (b) a transparent PNG screenshotted directly renders its transparent areas as solid black — if you're fetching a raw image URL that might have transparency, wrap it in a tiny local HTML file with `background:#fff` on the body and screenshot that instead, not the bare image URL.

### Crop it clean

When a screenshot includes UI chrome you don't want (site nav, download/share icons, a card border, a video site's search bar), crop those out before running the treatment — check the result visually afterward, since icon corners and rounded borders are easy to leave a sliver of. If a precise crop would still leave one small stray element (e.g. a single icon in a corner) and further cropping would cut real content, it's fine to paint over just that element with `ImageDraw.rectangle(..., fill=(255,255,255))` rather than sacrificing the crop.

### Replacing an existing thumbnail

If Richard says "keep the old one in case I switch back," save the new image under a *different* filename and update the card's `thumb` path — don't overwrite. Otherwise, overwriting the same filename is fine and is actually preferable when there's no reason to keep the old version, since it means no other file needs editing. The bundled script warns you on stdout if it's about to overwrite an existing file either way.

## Story pages

A story page tells what Richard did on a project and why it mattered. Use one when the work is private, or when the work needs more explanation than a card can give. Richard approved this design on 2026-12-27. Read one story page in `docs/` before you write a new one, and match it.

| Part | What goes there |
|---|---|
| Title | What Richard did, e.g. "Building an Agent-Ready Docs Framework" |
| Key numbers | Two or three figures above the text, from `facts` in the front matter (each has a `value` and a `label`). Take them from the story's own text. |
| Skills and Tools | Labels beside the text, from `<WorkTags skills="…" tools="…" />`. Use three to five skills. |
| Docs | A "Read the documentation" link, from `docs="https://…"` on `WorkTags`. Only for stories about docs that anyone can open. |
| `## Problem` | What was hard or missing, and for whom |
| `## Solution` | The decisions and the work, with one picture |
| `## Outcome` | What changed |
| `## See the Work` | Links to the work. If it's private, say so and link to a public example of the same approach. Keep the docs links here too, even with a Docs row at the top. |

**Text.** Richard usually supplies it. Edit lightly and keep his words and sentence rhythm. Take numbers only from him or the Resume page, never invent a fact or a role, and give correct credit to other people and to AI. Ask before you make an internal tool name or company plan public.

**Labels.** Use the same name for the same skill on every story: check the other stories first. Pick the most specific label, and don't list a skill next to a broader one that contains it. Use "AI workflow design", not "AI-assisted workflows". Use "Technical writing" only where writing the docs was the work. Don't show the employer as a label.

**Picture.** Use the card's picture again in Solution: the same diagram, or the full-color version of the same screenshot (full-color ones go in `static/img/stories/`). A diagram is a component that works in light mode, dark mode, and at phone width. Give every picture a text description. Check that a screenshot still matches the text, e.g. a renamed button.

**Hook it up.** A new story needs all of these:

1. The page in `docs/`, with a short file name (it becomes the web address, such as `/work/dita-to-markdown`), and `title`, `description`, `sidebar_label`, and `facts` in the front matter. `sidebar_label` is the short name in the path at the top of the page. Write it in title case.
2. The card in `data.js`, with `page: true`. The page takes its color, its picture, and its "Next story" link from the card.
3. For a new diagram component, a plain-text version in `scripts/lib/pages.mjs` (see `stripMdxForTwin`). Without it, `check:md-twins` fails.

## Card copy

- **One link per card.** Never stack two links on a card; Richard rejected that as inelegant. A second link, such as the live docs, goes on the story page. The whole card is the link.
- **The arrow shows where the link goes.** "Read more" with a sideways arrow (→) opens a story page on this site, in the same tab. Every other label gets the diagonal arrow (↗) and opens a new tab. `SampleGrid` draws both, so never type an arrow into the text.
- **`readLabel`** (cards without a story page) by what's on the other end of the link. Stay consistent with the ones in use: `Explore the report` / `Explore the design doc` (an interactive site), `View PDF`, `View deck` (training/slide decks), `Read the documentation` (a live docs site), `Read the piece` (an article/blog post), `Watch the video`, `Listen to the episode` (podcast), `View slides` (SlideShare-style presentation).
- **`meta`**: on the samples page's Technical Writing category, this is a short type label matching the source's own genre (`Admin Guide`, `Design Document`, `Overview Guide`, `Specification`, `User Guide`, `Writing Workshop`, `Technical Report`, `Instructional Design`). Everywhere else, it's `Format · Source` (e.g. `Article · TechWhirl`, `Podcast · Document360`) — drop the source if it's just Richard's own blog. Leave out dates; Richard prefers cards without them. A story card names the kind of project (e.g. `Migration Project`).
- **`blurb`**: one plain sentence describing what the piece actually covers — specific to its content, not a generic category description. Write it the way a person would describe the piece to a colleague, not marketing copy: no throat-clearing ("In this article, we explore..."), no hedging filler, no invented claims about impact or results that aren't in the source. If a blurb you write reads like it could be pasted onto a dozen other cards unchanged, it's too generic — go find the one specific thing this piece is actually about.

## After editing

1. Start the dev server (`npm start`, or reuse one already running) and load the page you changed.
2. Confirm the new image request comes back `200` (`read_network_requests`, filter on `img/samples`) — a typo'd filename fails silently as a broken image in the DOM, easy to miss visually.
3. Confirm the card's link resolves correctly — `/files/...` links need `internal: true`, and story pages need `page: true`.
4. If you added/removed a card, spot-check that the grid still reads fine at the count you left it at — a category jumping from a multiple-of-3 to something else is a fine, expected shift, not a bug, but do glance at it in case content ended up somewhere unintended.

5. For a story page, also check light mode, dark mode, and phone width.
6. Show Richard a preview (screenshots) and wait for his OK before anything is published.

Then use the `precheck` skill (the `dev` plugin) before pushing, and follow the repo's branch and pull request rules in `AGENTS.md`.

## Not yet built

A separate check for whether a card's image is still an accurate representation of its source (e.g. the linked doc changed and the screenshot is now stale) has been discussed but deliberately not built yet — don't try to improvise that here.

## After the task — capture what went wrong

Once the cards are updated, think about anything that fought you: an image source that wasn't in the priority order above, a crop or duotone treatment that needed a step this file doesn't mention, a card field whose behavior surprised you, a broken-image failure mode not already covered.

Write the durable ones into this file — under the image-sourcing order, the card copy conventions, or the post-edit checks — or into `scripts/make_thumbnail.py` if that's where the step actually lives. Most of what's here was worked out once the hard way; the point is not to work it out twice.

Only keep what generalizes. A specific card's awkward blurb or one bad source image isn't a lesson. If the run went smoothly, leave the file alone.
