---
name: portfolio-page-review
description: Review draft copy for Richard's portfolio site before it ships — a Google Doc (including suggestion-mode edits), a page's .md/.js source, or a multi-page edit pass. Covers technical accuracy against the repo, mechanical copyedits kept separate from voice suggestions, cross-page consistency (titles, years, dates, link text, citations across every page), deploy-blocking Vale conventions, and how well the page shows real evidence of skill. Use whenever Richard asks for feedback, a review, a copyedit, or a proofread of portfolio copy, shares a Google Doc of site text, asks whether pages are consistent or ready to ship, renames a title, term, or heading anywhere on the site, or asks to apply a reviewed draft to the site — even if he names only one page. Not for running the CI checks alone (precheck) or editing sample cards (sample-card-manager).
---

# Portfolio page review

An intake step plus five passes for draft portfolio copy. The draft is usually a Google Doc, sometimes a source file. The site is this repo (Docusaurus).

Run the steps in order. Lead the final write-up with priority, not with equal-weight sections per pass.

## Step 0 — Intake: is the draft current, and is it readable?

Do this before reviewing anything. Both failure modes below have shipped bad edits without any copy actually being wrong.

**Stale baseline.** The doc may have been copied from the site before recent merges. If you apply it wholesale, you silently revert fixes that are already on main. This is different from the draft being wrong: the draft is *old*. Pull main, then diff the draft's *unchanged* regions against the live files. Any unchanged region that differs from main means main moved on. Keep main's version and report the mismatch. Never paste text from the doc into the repo. Apply each accepted edit to the live file by hand.

**Tracked-changes ambiguity.** A suggestion-mode doc read through the Drive connector comes back with insertions and deletions concatenated ("technical docsknowledge", "I a'm", "woeit", "eodocument"). Guessing produces typos that ship. List every ambiguous change and ask Richard which reading he meant. Before you deliver, scan the final text for orphan fragments too.

## Pass 1 — Technical accuracy (verify, don't assume)

Don't review the draft against itself. Cross-check every factual claim against the actual source: the relevant repo files (SKILL.md files, config files like `.vale.ini`, `lychee.toml`, `.doc-detective.json`, test spec JSON, `AGENTS.md`, scripts). When the draft credits an external project or tool, verify it with a web fetch. Read the *current* state of every file the draft describes. Skills and specs get rewritten between passes.

Watch for:

- **Reversed or inverted claims.** A rewrite of a comparison accidentally swaps which thing does what. This is the highest-priority error class.
- **Stale descriptions.** Copy that undersells or overclaims what's built now. If you're unsure which is newer, check source file dates.
- **Misleading attributions.** The draft credits a named tool or pattern, but the actual build works differently than the name implies. For example, citing a true HTTP-content-negotiation project when the build is a workaround for not being able to do that.
- **Broken in-page anchors.** Lychee doesn't check URL fragments. For every `#anchor` link, confirm the `id` exists in the built HTML (`build/<route>/index.html`).
- **Link text vs. destination.** Link text should match the destination page's real title ("How I Built This", not "How I Built This Site").

## Pass 2 — Copyedit: mechanics only

"Copyedit" means mechanical defects: grammar, typos, missing articles, vendor capitalization, filename and link-text mismatches, and the deploy-blocking conventions below. These may be applied directly.

Anything that changes how a sentence *sounds* goes in a separate **Voice suggestions** list for Richard to accept or reject. That includes wordiness, verbal tics, a punchier opener, or a reordered list. Never apply these unilaterally. Richard's voice is the product, and a reviewer that rewrites it produces work he throws away.

**Deploy-blocking conventions.** Vale runs at error level in CI, so these break the deploy:

- Em dashes are unspaced (`word—word`). `Google.EmDash` is error-level. Copy pasted from Google Docs breaks this every time.
- Bold labels put the colon inside the bold: `**Vale:**`, not `**Vale**:`.
- New jargon usually needs an entry in `styles/config/vocabularies/Portfolio/accept.txt`, which accepts regexes. Case matters: all-caps `JIRA` passed as an acronym, but `Jira` needed an entry.

**Homepage twins.** Homepage copy lives in both `src/pages/index.js` and `src/pages/home.md`, and nothing syncs them. Any homepage edit goes in both. `npm run check:md-twins` only confirms the twin *exists*, not that it matches, so drift is silent. Compare the two by eye.

**Plain language.** Richard's bar: assume basic tech familiarity, but not terms like PR, MDX, CI, DOM, HTTP status codes, or a testing tool's step-type names (`runShell`, `checkLink`). For each jargon term, name it, say where it appears, and give a concrete plain-language swap. A term defined inline once is fine. The same term reused later without the definition nearby is not. Jargon swaps are voice suggestions, so they go in that list.

**Formatting consistency.** Check bold/colon patterns and heading styles across the page, plus artifacts in the exported doc. Doubled markup like `**word****:**` signals a real formatting bug worth a manual look, not just an export quirk.

## Pass 3 — Cross-page consistency

Most of the highest-value errors are invisible from any single page. Run this pass even when the draft touches only one page, because the page has to agree with all the others.

Start with the visible pages: `src/pages/home.md`, `src/pages/index.js`, `about.md`, `resume.md`, `how-i-built-this.md`, `docs/portfolio/samples.md`, the story pages in `docs/portfolio/projects/`, `src/components/SampleGrid/data.js`, and every frontmatter `description:` field.

A file list alone always misses somewhere, so for every term that has more than one variant, or that the draft renames, search the whole repo for each variant (old and new), skipping `node_modules`, `build`, and `.docusaurus`. The places page reviews have missed:

- `AGENTS.md` (agents read it for context and reintroduce whatever it says)
- `docusaurus.config.js` (site title, tagline, navbar and footer labels)
- `scripts/generate-llm-content.mjs` (the homepage's hardcoded llms.txt entry)
- `tests/doc-detective/*.spec.json` (specs that match on heading text fail silently here, since `test:docs` can't run on Richard's Windows computer)

Run this search after any rename, even when there's no draft to review. Check:

- **Role and title naming.** One name per concept. Real case: "AI Knowledge Architect" sat directly above an "AI Knowledge Management" panel, and the Work page said "AI & Content Engineering". About said "senior technical writer" where everything else said Principal.
- **Years of experience.** "Almost two decades" on About vs. "20+ years" on the home page.
- **Dates.** The same artifact dated the same way everywhere (resume and `data.js`). Employment ranges that overlap when they shouldn't.
- **Frontmatter and config vs. visible copy.** Descriptions and taglines lag behind page edits because nobody sees them.
- **External citations.** The same resource cited with the same URL on every page. One skill was once cited with two URLs that pointed at two different projects by different authors.
- **Link text vs. destination title.** Same check as Pass 1, applied site-wide.
- **Story page and card design.** Each story page and its card must match the standard in the sample-card-manager skill ("Story pages" and "Card copy"): the four sections, the label names, one link per card, and an entry in `sidebars.js`.

Report findings as a table: the term or claim, each variant with its location, and the variant to standardize on. If the right variant isn't obvious, ask.

## Pass 4 — Evidence read

Richard's framing: the page should give meaningful, specific evidence of technical-writing, content-engineering, and knowledge-architecture skill, not generic claims. Look specifically for cases where the source material (a SKILL.md, a config file, a script) is more impressive than the page copy reflects. This has been the single highest-value finding in past reviews. When you find one, quote or paraphrase the strongest specific line from the source, such as a design rationale or a concrete list of capabilities. Don't just say "expand this section."

**Check the vocabulary.** Compare the page's terms with the terms that the field uses for the same work. For each important term missing from the page, decide which gap it is:

- **Vocabulary gap.** He has done the work under another name, so rename it. This is legitimate and most of the value.
- **Experience gap.** He hasn't done it. Say so plainly.

Never paper over an experience gap with a vocabulary fix.

Separate every suggestion into:

- **Do now.** Cheap, no new infrastructure, fits an MVP. For example, surfacing text that already exists in a source file, or a static version of a dynamic idea.
- **Flag for later.** A real feature or redesign. Name it as out of scope for this pass so it doesn't get lost, but don't expand it into a spec unless asked.

If a placeholder references something "already built elsewhere on the site," check the repo to confirm it exists. If you can't find it, ask Richard.

## Pass 5 — Self-review

Before delivering, reread the draft feedback and cut anything that isn't a Pass 1 accuracy fix, a Pass 3 inconsistency, or Pass 4's highest-leverage recommendation. Merge overlapping items across passes. For example, jargon found during Pass 1 belongs in the Pass 2 list, not repeated separately. Lead the response with the one or two items that actually matter. Everything else can be a shorter secondary list. Don't pad the review to look thorough: a clean page deserves a short review.

## Verification

Only run this if you edited files. Hand off to the **precheck** skill (the `dev` plugin) rather than duplicating it. Its gate:

1. `vale docs/ src/pages/`: 0 errors
2. `npm run build`
3. `npm run check:md-twins`
4. `npm run check:llms-txt`

Do **not** run `npm run test:docs` on Richard's Windows computer. Chrome can't start there. It's a known, unrelated issue (see `AGENTS.md`), so don't debug it.

## Delivery

Reply inline in chat, not as a file or artifact. This is working feedback tied to one edit pass, not a durable reference document. Use the priority-led structure from Pass 5 and keep three lists distinct:

- Mechanical fixes (applied, or ready to apply)
- Voice suggestions (awaiting Richard's call)
- Questions: tracked-change ambiguities, stale-draft conflicts, and unresolved cross-page variants

Use tables for jargon swaps and cross-page variants when there are several. Keep the prose tight, per Richard's preference for direct, low-fluff communication.
