# AGENTS.md

Tool-agnostic project context for AI coding agents (Claude Code, Codex, or others) working on this repository. This file is the source of truth — update it as decisions change, and keep any tool-specific file (e.g., `CLAUDE.md`) as a thin pointer to this one rather than a duplicate.

## Project overview

Personal portfolio site for Richard Rabil, Principal Technical Writer, with practices in knowledge architecture and content engineering. The site itself is a demonstration artifact: it embodies a scalable docs-as-code implementation. The purpose is to demonstrate mastery of technical writing at a senior level and establish credibility in AI-assisted knowledge architecture.

Follows common docs-as-code portfolio conventions: a Markdown/MDX static site generator, automated prose linting, automated link checking, and a transparent "how this was built" narrative page — general best practices for demonstrating technical-writing and AI-collaboration credibility.

**Key philosophy — serve two readers:** every page, and this repo's own structure, is meant to work for a human reader *and* an AI agent reading or acting on it. That means writing content that renders cleanly for a person scanning it in a browser while also being clean, unambiguous source for an LLM parsing the Markdown/MDX directly (a crawler, a coding agent, a chatbot summarizing the site). This file is itself an example: a single human-readable Markdown file that also functions as machine-actionable standing context for any agent working in this repo. Weave this framing into page content going forward — it's a natural extension of the "governance frameworks that keep AI outputs reliable" positioning already used in the resume and About page — rather than treating human-facing and AI-facing content as separate concerns.

## Site architecture decisions

**Static site generator:** Docusaurus — chosen for solid Markdown/MDX support, an active plugin ecosystem, and native GitHub Pages compatibility.

**Hosting:** GitHub Pages at `portfolio.richardrabil.com` (custom domain; CNAME to `rrabil.github.io`, set in WordPress.com DNS; old `rrabil.github.io/portfolio/` URLs redirect), free tier, deployed via GitHub Actions using `actions/deploy-pages`.

**Navigation** (`docusaurus.config.js` → `themeConfig.navbar`):

- Home
- About Me
- Work → the Work page (flat link, not a dropdown)
- Resume
- How I Built This → single page (flat link, not a dropdown)
- Blog (right-aligned) → external link to richardrabil.com (not hosted on this site)
- Contact (right-aligned) → Richard's LinkedIn profile (the only public contact channel)

The footer is one row: Resume, How I Built This, GitHub (this repo), Blog, and Contact (LinkedIn). There is no left navigation anywhere on the site.

**Social preview:** `themeConfig.image` points at `static/img/social-card.jpg` (1200×630), so every page's `og:image`/`twitter:image` uses it when shared on LinkedIn, Slack, or X; `themeConfig.metadata` adds `twitter:card=summary_large_image` and the image's size and alt text. The card shows the home headline beside a wall of work samples. Richard chose this design on 2026-12-28 and does not want his photo on it. If the headline changes, make the card again so it still matches the home hero.

**Pages are not published until they have real content** (a standing policy, not an oversight — see commit `572dd84`). A "coming soon" stub is not added as a live route, even unlinked, because it still appears in `llms.txt` and search results. When a page is ready, add it to the navbar/footer config and this section together.

Favicon (the browser tab icon) is a white serif R on the site's teal, chosen by Richard on 2026-12-28. `static/img/favicon.svg` is the source drawing. `static/img/favicon.ico` is made from it at 16, 32, 48, and 64 pixels, and is the file that the site uses.

## Repo structure

```
/docs                      → the Work page (index.md) and one file per project story.
                             Published under /work (`routeBasePath` in
                             docusaurus.config.js): the file name is the web address,
                             so dita-to-markdown.md is /work/dita-to-markdown.
                             (/docs/skills-agents was retired
                             2026-09-22 — see "Skills & Agents" under page content notes)
/src/pages                → top-level routes: index.js (home), home.md (hand-authored
                             Markdown twin of index.js, excluded from routing — see
                             "Machine-readable content layer"), about.md, resume.md,
                             how-i-built-this.md
/src/css, /src/components  → shared styles and React components
/scripts                   → build-time Node scripts, run via npm lifecycle hooks
  /scripts/generate-llm-content.mjs → postbuild step, see "Machine-readable content layer"
  /scripts/lib/redirects.mjs → old addresses and the pages they forward to
  /scripts/lib/pages.mjs    → shared route/frontmatter logic for that script and its checks
/checks                    → self-healing docs components, one module per check
  /checks/link-checker      → currently just documents that Lychee (in CI) fills this role
  /checks/md-twin-checker   → verifies every page has a Markdown twin + alternate-link tag
  /checks/llms-txt-checker  → verifies llms.txt matches the site's actual pages
  /checks/site-health       → daily check of the live site: uptime, links, Pa11y, Lighthouse
  /checks/kit-updates       → weekly check for changes in the kit and the skills library
/styles                    → Vale style packages; styles/Google fetched via `vale sync`
                             (not tracked in git), styles/config/ holds the project vocab
/.claude/settings.json     → turns on Richard's shared skills library (rrabil/skills):
                             the docs and dev plugins, with auto-update on. See
                             "Skills and local checks".
/.claude/skills            → skills for this site only: sample-card-manager (cards and
                             story pages) and portfolio-page-review
/CHANGELOG.md              → the full record of changes; written by the weekly job
/release-notes.yml         → settings for that job (changelog on, release notes page off)
/.github/workflows/pages.yml → calls the kit's shared pipeline: lint, links, build,
                             checks, agent score, deploy
/sample.meta.yml           → facts about this site for the kit's checks
/agent-docs.config.yml     → settings for the weekly agent score of the live site
static/                    → images, favicon, .nojekyll
```

## Visual design (Gallery, approved by Richard 2026-12-28)

- **Look:** a white page, large Source Serif 4 titles, Inter for text, and one color for each Work section: teal (Technical Communication), blue (Knowledge Architecture), amber (Content Engineering), and wine (Career & Craft). Both fonts are npm packages (`@fontsource-variable`), so no page calls a font service. Dark mode keeps the strong colors and darkens the cards.
- **Colors:** put `data-practice="tc"` (or `ka`, `ce`, `cc`) on an element and use the `--p-…` variables inside it. `src/css/custom.css` defines them. Don't write a section color anywhere else.
- **Sections:** `src/components/practices.js` is the one list of sections, filter groups, and cards. The Work page, story pages, and home page all read it.
- **Color bands:** story pages and How I Built This have a color band at the top, and the top menu takes its color. Other pages set the band with `wrapperClassName: band-ce` in the front matter.
- **Page layouts:** Resume and How I Built This wrap their text in `<PageIntro>` and `<PageBody>` (`src/components/PageLayout`), which adds the "On this page" menu. The swizzled `MDXPage`, `DocRoot/Layout`, and `DocItem/Layout` replace the Docusaurus columns with full-width pages.
- **Page styles:** in `src/css/custom.css`, style the Work page through `page-work` (a class on the page itself). Don't use the `docs-doc-id-…` class that Docusaurus puts on `<html>`. Docusaurus takes it away for a moment while a page starts, and the page jumps.
- **Pictures load late:** `Picture` (`src/components/SampleGrid`) uses `content-visibility: auto`, so the browser downloads a picture only when the reader gets near it. Keep that line, or the Work page downloads all of its pictures at once.
- **Arrows:** a sideways arrow stays on this site, a diagonal arrow opens another site in a new tab, and a down arrow goes to a place on the same page. Use `src/components/Arrow.js`.

## CI pipeline (GitHub Actions — `.github/workflows/pages.yml`)

The steps live in the [Docs That Work kit](https://github.com/rrabil/docs-that-work-kit), in its shared workflow `build-and-check.yml`. `pages.yml` here is a short file that calls it, so a fix in the kit reaches this site without a copy. To change a step, change the kit. To change what the steps check on this site, change the settings in `pages.yml`:

1. **Lint** runs Vale on `docs/` and `src/pages/` (`vale-paths`). Vale is installed directly, not through a third-party Action. Errors block the deploy.
2. **Links** runs Lychee on `docs/**/*.md`, `src/**/*.md`, `src/**/*.js`, and root `*.md` (`link-paths`). The JavaScript files are there because the home and Work card links live in `src/pages/index.js` and `src/components/SampleGrid/data.js`; two broken card links once shipped because Lychee did not read them. It reports broken links but does **not** block, so a page that another site moved can't stop a deploy. A link between two pages of this site is checked against the build. The kit adds its own excluded domains to the ones in `lychee.toml`.
3. **Build** runs `npm ci` and `npm run build`, which also runs `scripts/generate-llm-content.mjs` as `postbuild` (see "Machine-readable content layer").
4. **Kit checks** runs the kit's checks on the build, then this site's own checks with `npm run check:site` (`site-checks`): `checks/md-twin-checker` and `checks/llms-txt-checker`. Both block the deploy.
5. **afdocs score** scores how well AI agents can read the build. It never blocks.
6. **Deploy** publishes to GitHub Pages. It runs on a push to `main`, or when someone starts the pipeline by hand on `main`, after Lint, Build, and Kit checks pass. If GitHub fails to publish, it tries two more times.

Lint and Build run at the same time. Links, Kit checks, and the afdocs score start after Build. Links needs the build so that it can follow a link such as `/work` to the built page. `sample.meta.yml` tells the kit the site's address, generator, and main pages. The pipeline runs on a push or pull request to `main` and by hand.

On Mondays, `pages.yml` also calls the kit's `agent-readiness.yml`, which checks the live site the way an AI agent reads it. It never blocks. A problem opens one self-closing issue with the label `agent-readiness`. Its page list is in `agent-docs.config.yml`; keep it in step with `top_pages` in `sample.meta.yml`.

Four scheduled workflows sit outside this pipeline and never block a deploy. The first three each report through one self-closing GitHub issue:

- **`sample-links.yml`** — daily Lychee check of the home and Work card links (label `broken-sample-link`).
- **`site-health.yml`** — daily check of the *published* site, pages taken from the live `sitemap.xml`: uptime, Lychee on every live page, Pa11y (WCAG 2 AA errors, HTML CodeSniffer + axe), and Lighthouse CI (performance, best practices, SEO thresholds in `checks/site-health/lighthouserc.json`). Label `site-health`. Also runs as a test on PRs that change it, without opening an issue. See `checks/site-health/README.md`.
- **`kit-updates.yml`** — weekly check (Monday) of the two repos this site depends on, rrabil/docs-that-work-kit and rrabil/skills: copied files that no longer match, and changes since the last review. Label `kit-updates`. See `checks/kit-updates/README.md`.
- **`release-notes.yml`** — weekly changelog job (Monday). It calls the kit's shared workflow, adds merged pull requests and direct commits to `CHANGELOG.md`, and opens one pull request on `release-notes/next`. It opens no issue. The release notes page is off, so the AI step never runs and no `CLAUDE_CODE_OAUTH_TOKEN` secret is needed. The caller file is a copy from the kit; do not edit it here. Don't add `CHANGELOG.md` lines by hand in a pull request, because the job adds them after the merge.

## Self-healing docs principle

`/checks` is designed as a modular, scalable checker system, not a single-purpose script — though in practice, the first (and so far only) check is fulfilled by Lychee in CI rather than a hand-rolled module, and `checks/link-checker/README.md` documents that as the current, intentional state.

- Each check is meant to be a self-contained module with a shared runner interface: input = site build output or source, output = pass/fail + report.
- Decided: the link checker runs against Markdown/MDX and JS source (card data), not built HTML output (see the Lychee `args` in the workflow).
- Future checks (backlog, not yet built): broken image references, heading-anchor drift, front-matter/metadata validation.
- Adding a new check should mean adding a new module, not rewriting the runner or existing checks.

## Machine-readable content layer

GitHub Pages is a static host with no server-side content negotiation, so agents can't get plain Markdown from a page by sending an `Accept` header — the workaround is a predictable, always-present parallel file per page, discovered via a standard `<link rel="alternate">` tag and indexed by an `llms.txt`, all produced automatically at build time (`scripts/generate-llm-content.mjs`, run as npm's `postbuild` after `docusaurus build`):

- Every page built from a Markdown source (`docs/**/*.md`, `src/pages/**/*.md`) gets its raw Markdown copied to `<route>/index.md` next to its generated `<route>/index.html` — e.g., `about.md` → `/about/index.html` and `/about/index.md`.
- Every generated `<route>/index.html` gets `<link rel="alternate" type="text/markdown" href="…">` injected into its `<head>`, pointing at that page's twin with an absolute URL, and a comment that names `llms.txt` and the twin. `404.html` gets the comment and the hidden directive too, without a twin.
- `llms.txt` is regenerated fresh at the site root on every build, listing every page's title, description (from frontmatter — added where missing), and an **absolute link straight to the page's Markdown twin** (e.g. `https://portfolio.richardrabil.com/about/index.md`). The main pages come first, in the order of `top_pages` in `sample.meta.yml`. Never hand-edit it. The site URL lives in `SITE_URL` in `scripts/lib/pages.mjs`; keep it in sync with `url` in `docusaurus.config.js`.
- **Hidden llms.txt directive in every HTML page:** right after the opening `<body>` tag, the generator inserts a `<div data-llms-txt-directive>` with links to `llms.txt` and the page's own twin. It goes *outside* `#__docusaurus` on purpose: anything added inside the React root causes a hydration mismatch. It is hidden from people with clip-style CSS (not `display:none`, which some agents strip), `aria-hidden="true"`, and `tabindex="-1"` on its links, so it changes nothing for sighted, screen-reader, or keyboard users. The step is idempotent (skips a file that already has the marker).
- **Directive line at the top of every twin:** the published `index.md` gets `> For the complete documentation index, see [llms.txt](…)` after the front matter (or at the top if there is none).
- **Absolute links inside twins:** the published `index.md` has root-relative links rewritten to absolute URLs, because a root-relative link is useless once an agent copies the Markdown elsewhere. A page link goes to that page's twin (`](/about)` → `](https://portfolio.richardrabil.com/about/index.md)`; anchors are kept, e.g. `/how-i-built-this/index.md#skills`). A link to a file (an image or a PDF) keeps its path. External links, `#anchor`-only links, inline code, and fenced code blocks are left alone.
- **Plain Markdown in twins:** the published `index.md` has MDX-only code turned into plain Markdown (`stripMdxForTwin` in `scripts/lib/pages.mjs`): front matter keeps only `title` and `description`, `import`/`export` lines are removed, `<SampleGrid items={…} />` becomes a Markdown list of that section's cards from `src/components/SampleGrid/data.js`, layout tags (`<PageIntro>`, `<PageBody>`, `<SectionCards />`, `<WorkSections>`, `<FilterSection>`) are dropped and their content stays, `<PipelineDiagram />` becomes the numbered list in `PIPELINE_DIAGRAM_MARKDOWN` (keep it in sync with `src/components/PipelineDiagram`), `<MigrationDiagram />`, `<AgentReadyDiagram />`, `<KitDiagram />`, and `<SkillsLibraryDiagram />` each become a short text description (`MIGRATION_DIAGRAM_MARKDOWN` and its siblings), and a JSX `<img src={require('@site/static/…')}>` becomes a Markdown image with an absolute URL (its layout `<div className>` wrapper is dropped). md-twin-checker fails the build if any twin still has JSX, `className`, `require(`, or `import`/`export` outside code, so a new component needs a matching rule here first.
- **"Use with AI" menu:** every page built from Markdown shows the Docs That Work kit's "Use with AI" menu beside its title (`src/components/UseWithAI`, added with the title by `src/components/PageTitle.js`, which the swizzled `src/theme/MDXComponents.js` uses for every first-level heading). `use-with-ai.js` and `use-with-ai.css` in that folder are copies of the kit's shared menu (`menu/` in rrabil/docs-that-work-kit); do not edit them here, copy them again from the kit when the kit changes (`checks/kit-updates` reports when they no longer match). The menu takes the site's colors through the `--uwa-*` variables in `custom.css`. **Three options, on purpose:** Copy as Markdown, View as Markdown (opens the page's twin in a new tab), and View llms.txt. No "Open in Claude/ChatGPT" links on this site. History: on 2026-12-08 Richard decided against a one-click copy action and against Claude/ChatGPT links; on 2026-12-13 he reversed the copy decision (Copy as Markdown is now on) and kept the no-Claude/ChatGPT rule. The homepage (`index.js`) is plain React and has no menu. Twins only exist in a production build, so View as Markdown 404s under `npm start`; test with `npm run build && npm run serve`.
- All three twin/HTML changes happen at publish time, in the generator. **Never edit `docs/` or `src/pages/` source files to get them** — the sources keep normal root-relative links.
- The homepage is a deliberate special case: `index.js` is hand-written React with no Markdown source, so `src/pages/home.md` is a **hand-authored** Markdown twin — excluded from Docusaurus's own page routing (`docusaurus.config.js` → `pages.exclude`) so it doesn't also render as a real `/home` page, but still copied to `/index.md` and linked from `/index.html` by the same build step. Its `llms.txt` entry is hardcoded in the generator script rather than read from frontmatter, since there's no "real" content page backing it — keep that entry in sync with `home.md` by hand if either changes.
- `checks/md-twin-checker` (twin + alternate link + both directives + no leftover root-relative page links) and `checks/llms-txt-checker` (two-way match between llms.txt twin URLs and the build output) verify this output independently, as a safety net on top of automatic regeneration (e.g., catching a manual/partial deploy that skipped the build step) — not a substitute for it.
- True `Accept`-header content negotiation (serving different content from the same URL) is explicitly out of scope — GitHub Pages can't do it, and client-side JS workarounds were deliberately rejected in favor of this plain-parallel-file approach.

## Page content notes

**Done (was a backlog idea):** How I Built This, Documentation Pipeline Portfolio, and Doc Detective Examples have been consolidated into a single page (`src/pages/how-i-built-this.md`). The three pages had real content overlap — all three narrated the same CI pipeline at different levels of detail. The two retired pages were archived outside the repo (under `Career/portfolio-archive/retired-pages/`) rather than only deleted, and they remain in git history at commit `367eb9d`.

**Home** (`src/pages/index.js`, hand-written React, plus `src/pages/home.md`, its hand-authored Markdown twin for the machine-readable content layer — see that section) — written. Hero (headline line "Principal Technical Writer · Knowledge Architecture · Content Engineering", "Delivering useful technical knowledge at scale—for humans and agents"; buttons: View My Work, View My Resume, Contact Me on LinkedIn; and an inline-SVG Venn diagram of the three practices with "Docs that work" where all three overlap. On a tablet or phone the diagram moves under the "What I do" heading, and on a phone the hero drops the View My Resume button; Richard asked for both on 2026-12-28), "What I do" (one sentence that names the three practices, with the More about me link right after it, then a color card per practice, with a link to its Work section), "A sampling of things I've shipped" (twelve rows in two columns, all picked from the Work page's lists. The Tableside API docs come first, on the left, with a Content Engineering story beside them. Richard chose this on 2026-12-28 and turned down a larger card for the newest work), "How I built this site" (an amber band, like the How I Built This page it opens; Richard's own words from 2026-12-28 and a link to How I Built This, above the shared `src/components/PipelineDiagram` component, also used under Content Pipeline on How I Built This. It is an HTML diagram of one Markdown source going through the six-step pipeline and forking into a web page for people and a Markdown twin + `llms.txt` for agents; Link Check and Agent Score are shown as report-only because they never block), and "Contact me on LinkedIn" (a teal band with a LinkedIn button and a View My Resume button). If `index.js`'s content changes, update `home.md` to match — nothing keeps them in sync automatically.

**About Me** (`src/pages/about.md`) — written. The title row matches the Resume, and his photo sits on the right of the opening paragraph (Richard, 2026-12-28). It has no "On this page" menu, because the page is short. States the three practices in prose, one section each (headings start with the practice name): one section on why Richard writes (technical-communication background, MA in Tech Comm), one on the "systems mindset" (governance, IA, content lifecycle across Opower and Oracle), one on where AI comes in (knowledge architecture, prompts/skills/agents). Explicitly notes the words on the page are human-written even though AI helped with scaffolding — reinforces the judgment-over-tool-fluency positioning. Not a resume-bullet dump.

**Work** (`docs/index.md`, published at `/work`, nav item) — written. Existing published pieces (Document360 podcast, STC Intercom, A List Apart), each linking to the original external source rather than reproducing content. Four sections: Technical Communication, Knowledge Architecture, Content Engineering, and Career & Craft (see "Three-part identity and labels"). Technical Communication has three groups, chosen by Richard on 2026-12-28: Product Docs (docs for people who use or administer a product), Developer Docs (docs for people who integrate with it, including API docs), and Reports, Design, and Training. Four large color cards at the top jump to the sections (not on a phone). Beside the sections, `src/components/WorkSections` shows two floating boxes: "On this page", which marks the section in view, and a filter, which shows only one section or group at a time. On a phone only the filter shows, above the cards, and every card is a row. Each section and group is wrapped in a `FilterSection`; a new one needs that wrapper and an entry in `src/components/practices.js`. Card counts update by themselves. A link to a section sets the filter back to All. The cards are rows with a small picture, the type, the title, a short description, and the link text: "Read more" with a sideways arrow for a story page, or the card's `linkText` with a diagonal arrow for a link that opens a new tab (Richard asked for the link text on 2026-12-30). Career & Craft uses `layout="list"`, which shows only the type and title. Phones don't show the description. Richard chose these compact rows over large tiles on 2026-12-29, so the page is easier to scan. In a group, pass `headingLevel={4}` to `SampleGrid` so the card titles sit below the group heading. The Content Engineering section ends with a link to How I Built This, as the pipeline that anyone can look inside.

**Project stories** (the other files in `docs/`, published at `/work/<file name>`): one page per project that can't be linked to directly, with key numbers at the top (`facts` in the front matter), Skills and Tools labels beside the text (`src/components/WorkTags`), and the sections Problem, Solution, Outcome, and See the Work. The first is `dita-to-markdown.md`. Keep file names short, because they are the web address. Keep addresses at two levels (Work, then the story) and leave the section out, so a story can move between sections and keep its address. If you rename a story file, add the old address to `scripts/lib/redirects.mjs`. The page then forwards, and its Markdown twin stays available at the old address. The addresses under `/docs/portfolio/` used before 2026-12-28 work this way. Each story has a card on Work. In `src/components/SampleGrid/data.js`, set `page: true` on that card so it opens in the same tab. A story card opens in the same tab. If the documentation itself is public, add `docs="https://…"` to `WorkTags` for a "Read the documentation" link below the labels, and keep the links under See the Work. Write each story's `sidebar_label` in title case, like the page titles. It is the short name in the path at the top of the page (Work / section / story). `src/components/Story` adds that path, the color band, and the link to the next story, and takes the color and picture from the story's card. Take numbers only from Richard or the Resume page, and keep the two in agreement.

**Skills & Agents** (`docs/skills-agents/`) — **retired 2026-09-22, do not recreate without a deliberate decision.** The section held `standing-rules-vs-memory.md` (an overview page whose intro and two of three subsections were still "Content coming soon") and `evaluating-third-party-skills.md` (a written case study comparing and merging two third-party AI-editing skills). Rather than finish the section, it was removed: the Work page's "Agents and Skills" section now links straight to the Skills and AGENTS.md sections of How I Built This, which cover the same ground with real content. Both files were archived to `Career/portfolio-archive/retired-pages/2026-09-22-skills-agents-removal/` and remain in git history at commit `203296e`. The standing-rules-versus-accumulated-memory distinction it was meant to explain is still unwritten anywhere on the site; if it returns, it needs a deliberate home rather than a rebuilt placeholder section.

**API Sample** — the story `docs/tableside-api.md` and the first card under Developer Docs. The docs themselves are a separate Mintlify site, https://tableside-api.richardrabil.com (repo rrabil/tableside-api), with a mock server that returns sample data. The card shows the site's home page. The large picture on the story page uses its own colors (`fullColor: true` in `data.js`), because the site's look is part of the work. Small ones (the home page and the Work page) keep the tint, so the rows match. Richard chose this mix on 2026-12-28. It replaces the `/api-sample` stub that was removed on 2026-11-19; do not bring that route back.

**How I Built This** (`src/pages/how-i-built-this.md`) — written. The consolidated home for everything about how this site is built; the former Documentation Pipeline Portfolio and Doc Detective Examples pages were merged into it. Five sections, in order: System Overview (Docusaurus/GitHub Pages/Actions), Content Pipeline (Vale, Lychee, md-twin-checker, llms-txt-checker), Doc Detective Checks (one subsection per spec in `tests/doc-detective/`), Skills (one subsection per skill), AGENTS.md (this file, as a "serve two audiences" artifact).

Conventions on this page, apply them to any edit:

- Bold-label pattern is **Label:** with the colon *inside* the bold, not **Label**: — consistently, for every labeled paragraph.
- Don't hardcode test results or counts that go stale. The Doc Detective section closes with a reproducibility line pointing at `tests/doc-detective/` and `npm run test:docs` instead.
- Add a subsection here when a new spec or skill is added, so the page stays a complete inventory rather than a snapshot.

Note: the earlier version of this page carried an "Editorial judgment" section (concrete moments of catching or correcting AI output — a linting Action that silently swallowed failures, an MDX comment-syntax fix that solved the build error but not the linter-suppression goal). The consolidated copy drops it. That material is preserved in the archive alongside the retired pages and in git history at `367eb9d`; if judgment-call narrative returns to the site, it needs a deliberate home rather than being re-added here by default.

**Resume** (`src/pages/resume.md`) — written. Mirrors Richard's master resume (a Google Doc). Each job shows the master's "Summary:" paragraph split into bullets, one sentence per bullet, plus a few selected results. The master's detailed bullets and Oracle's group headings are left off on purpose, and a line after the opening paragraph tells readers how to ask for a full resume (Richard, 2026-12-29). The top of the page is short on purpose: his name, his three titles ("Principal Technical Writer | Knowledge Architect | Content Engineer", his words), one paragraph, and one italic line that also links to Work and the blog, with no "Professional Summary" label (Richard, 2026-12-30). The Oracle entry ends with a "Related Samples:" line linking its Work stories. Selected Projects has one short bullet per project, each ending with a link to its page on this site. Selected Publications and Awards stay on the page. Content matches the master except for the top of the page and the allowed differences below. Edits to resume wording start in the master; don't reword the page independently.

**No downloadable resume PDF (decided 2026-11-19):** Richard doesn't want his resume downloadable. Every resume call to action links to the `/resume` page instead. Don't add a PDF or a download button back without asking him.

**Allowed differences from the master** (never "fix" these to match):

- No street address, phone number, or email. Contact goes through LinkedIn.
- A link row under the summary (Samples, Blog, in that order) instead of the master's contact line. LinkedIn is in the "message me on LinkedIn" line above it, so the row leaves it out (Richard, 2026-12-29).
- The headline ends with "Content Engineering | Docs-as-Code" (Richard, 2026-12-28), where the master has "Content Engineering & Docs-as-Code".
- Web formatting: italic date lines, en dashes, the Tools table, straight apostrophes.
- Site-native links: Selected Projects links to How I Built This and the Work stories; Publications ends with a link to Work Samples instead of the master's "See more samples" line.
- Evidence links inside bullets (to samples, How I Built This, blog posts) — added value for portfolio visitors; the words around them still match the master.
- Job summaries: the master's "Summary:" label is dropped, the paragraph becomes bullets, and the Opower descriptor on the date line is dropped because its summary already says it.
- The master's sentence about capturing test results for Oracle's company-wide rendering tool is left off this public page.
- "e.g.," becomes "for example," (Vale's Google.Latin rule blocks it).

## Skills and local checks

`.claude/settings.json` turns on two plugins from Richard's shared skills library, [rrabil/skills](https://github.com/rrabil/skills): `docs` (for example docs-review and de-slop) and `dev` (precheck). Claude Code asks to install them the first time it opens this repo, and `autoUpdate` keeps them current on that computer. Cloud sessions don't read the marketplace from this file; they get the plugins from Richard's claude.ai account. Other agents can install the same skills with `npx skills add rrabil/skills`.

- **Before a push:** use the library's `precheck` skill. The steps are in the kit, so `pages.yml` does not list them. Run these here: `vale docs/ src/pages/`, `npm run build`, then `npm run check:site`. The kit's own checks need a copy of the kit: `node <kit folder>/checks/run.mjs --sample .` after `npm install` in the kit folder. Lychee is not blocking, so run it only if it is installed.
- **Page reviews:** use the library's `docs-review` skill.

Two skills are only for this site, so they live here in `.claude/skills/` and not in the library. Claude Code finds them by itself. Other agents can read each `SKILL.md` as instructions:

- **`sample-card-manager`:** add or change a Work card, its thumbnail, or a project story page. It holds the standard design for both.
- **`portfolio-page-review`:** review draft copy for this site: facts, copyedits, and agreement between pages.

This repo is public. Keep private details out of these skills, such as folder paths on Richard's computer and personal notes.

Facts about this repo that `precheck` needs to know:

- Vale must be on PATH (CI uses v3.17.1). In a new git worktree, Vale fails with "style 'Google' does not exist" because `styles/Google` is gitignored. Run `vale sync`.
- A flagged word can be a correct term that is not yet in `styles/config/vocabularies/Portfolio/accept.txt`. Add it there. The file accepts regexes, and case matters.
- `check:md-twins` only checks that each twin exists. It does not compare `src/pages/index.js` with `src/pages/home.md`. Compare those two by eye after a homepage edit.
- Do not run `npm run test:docs` on Richard's Windows computer. Corporate endpoint security stops Chrome from starting. This is a known problem and is not related to the change.
- Richard's Windows shell has `HTTP_PROXY`/`HTTPS_PROXY` set for a VPN helper that is not always on. If `npm install`, `git fetch`, or `git push` fails with a connection error, run that one command again with the variables empty: `HTTP_PROXY= HTTPS_PROXY= http_proxy= https_proxy= npm install`. Do not change his shell profile.

## Messaging & positioning context (for content generation, not code)

- Three-part identity (decided 2026-11-19, replaces the old "dual identity"): one title, Principal Technical Writer, plus two practices, Knowledge Architecture and Content Engineering. "AI" is no longer in the title; it runs through all three practices. See "Three-part identity and labels" below.
- Differentiator to emphasize throughout the site: judgment over tool-fluency — documented evidence of knowing when and why to override AI output, not just AI tool use itself.
- New, related differentiator to start weaving in: serving human readers and AI agents as first-class audiences at once, not sequentially — content and structure (this file included) designed to be equally legible to a person and to an agent parsing it. Frame this as a natural extension of the governance-framework work, not a separate gimmick.
- Resume stays broad/high-level; specific narrow evidence is reserved for other written materials and site narrative pages like "How I Built This" — not for resume bullets.
- Domain expertise to leverage: DITA/Oxygen migrations, docs-as-code, Confluence governance, Oracle Utilities domain knowledge (usage data, billing, meter readings).

## Three-part identity and labels

Decided with Richard on 2026-11-19. Use these words everywhere: headline, Work sections, resume, About, page descriptions.

- **Technical Communication**: docs people read. Document types such as user, admin, integration, and API docs live here.
- **Knowledge Architecture**: the structure under the docs. Umbrella over information architecture, content models, taxonomy, metadata, governance, and knowledge management. Keep "knowledge management" visible as a keyword.
- **Content Engineering**: the systems that build, check, and publish docs: docs-as-code, pipelines, AI workflows, agent skills.

Tests for borderline items: knowledge architecture produces decisions and models; content engineering produces things that run. Knowledge architecture is the structure; knowledge management is the people and habits around it.

**Labels** (for Work cards and future detail pages): `practice` (exactly one of the three above), `type` (what kind of thing: User guide, API reference, Specification, Knowledge base, Migration, Pipeline, Article, Talk…), `skills` (what was done: Information architecture, Content modeling, Taxonomy and metadata, Knowledge management, Docs-as-code, AI workflows, Governance, Editing…), `tools` (what was used: Git, Markdown, DITA/XML, Docusaurus, Vale, MadCap Flare, Confluence, Jira, Quarto, Claude Code, Codex…). Rule of thumb: a kind of document is a type, a way of working is a skill, a product is a tool. A new practice should be rare.

## Standing rules for agents working in this repo

- Verify the installed/current version of any library or framework before writing code against its API or schema — do not assume from training knowledge.
- Write test instructions (e.g., for Doc Detective or similar tools) for the tool's parser, not as prose a human would read.
- Flag side effects of any suggested change before making it (e.g., file-type conversions that alter framework behavior), rather than surfacing them only after something breaks.
- Content-only changes (copy in `docs/` and `src/pages/`, frontmatter, the site tagline) can go straight to `main` once Vale, the build, and the machine-readable checks pass. Structural changes go through a branch and PR.
- When a repeated correction happens twice, it belongs in this file, not just in session memory.
- When writing or editing site content, hold both audiences in mind: it should read naturally for a human visitor and remain clean, unambiguous Markdown/MDX for an AI agent parsing the source directly. Don't sacrifice one for the other.
- At the start of any session that touches the resume or when asked, check `../handoffs/portfolio-resume-sync.md` for pending batches. Apply them, tick them off, and log the commit. Never edit resume content from any other source.
