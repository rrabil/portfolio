#!/usr/bin/env node
/**
 * Post-build step for the machine-readable content layer (AGENTS.md ->
 * "Machine-readable content layer"). For every page whose HTML is built
 * from a Markdown source under docs/ or src/pages/, this script:
 *
 *   1. Copies the raw Markdown source to <route>/index.md in the build
 *      output, alongside the generated <route>/index.html.
 *   2. Injects a `<link rel="alternate" type="text/markdown">` tag into
 *      that page's HTML <head> pointing at its Markdown twin.
 *   3. Inserts a hidden llms.txt directive at the top of that page's
 *      HTML <body>, and a comment with the same addresses in <head>, so
 *      an agent that lands on any page can find the site index and the
 *      page's own Markdown twin.
 *   4. In the published twin only (never the source file): turns MDX
 *      code (imports, components, JSX images) into plain Markdown, adds an
 *      llms.txt directive line after the front matter, and rewrites
 *      internal links to absolute URLs.
 *      A link to a page points to that page's twin.
 *   5. Regenerates llms.txt at the site root from page frontmatter,
 *      with absolute links straight to each page's Markdown twin. The
 *      main pages (`top_pages` in sample.meta.yml) come first.
 *   6. Copies the twin of each moved page to its old address too (see
 *      scripts/lib/redirects.mjs), so saved links to it keep working.
 *   7. Adds the llms.txt pointers to 404.html, which has no twin.
 *
 * The homepage is a special case: index.js has no Markdown source, so
 * src/pages/home.md is a hand-authored twin (excluded from Docusaurus's
 * own page routing via the `pages.exclude` option in
 * docusaurus.config.js, so it does not also render as a real /home
 * page). It still gets steps 1 and 2 above, and its llms.txt entry is
 * hardcoded below rather than read from frontmatter, since there's no
 * "real" source page to attribute it to.
 *
 * Run automatically via `postbuild` in package.json. See also
 * checks/md-twin-checker and checks/llms-txt-checker, which verify this
 * step's output independently.
 */

import {copyFileSync, readFileSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {
  BUILD_DIR,
  HOME_ROUTE,
  HOME_SOURCE,
  LLMS_TXT_URL,
  addTwinDirective,
  collectPages,
  existsSync,
  mdTwinAbsoluteUrl,
  mkdirSync,
  rewriteInternalLinks,
  routeToBuildDir,
  ROOT,
  stripMdxForTwin,
  topRoutes,
} from './lib/pages.mjs';
import {REDIRECTS} from './lib/redirects.mjs';

// Card data for <SampleGrid> on the Work page, so the twin can list the
// cards as plain Markdown. Loaded from source text (not a file import)
// because package.json has no "type": "module" and data.js uses `export`.
async function loadSampleData() {
  const file = path.join(ROOT, 'src', 'components', 'SampleGrid', 'data.js');
  const code = readFileSync(file, 'utf8');
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}


const HOME_ENTRY = {
  title: 'Richard Rabil — Principal Technical Writer · Knowledge Architecture · Content Engineering',
  description:
    "Portfolio homepage: three layers of practice (technical communication, knowledge architecture, content engineering), selected published work, and the pipeline that builds this site.",
};

function injectAlternateLink(htmlFile, mdHref) {
  if (!existsSync(htmlFile)) {
    throw new Error(
      `Expected generated HTML at ${path.relative(BUILD_DIR, htmlFile)} but it does not exist. Run \`docusaurus build\` first.`
    );
  }
  const html = readFileSync(htmlFile, 'utf8');
  const tag = `<link rel="alternate" type="text/markdown" href="${mdHref}">`;
  if (html.includes(tag)) return;
  if (!html.includes('</head>')) {
    throw new Error(`No </head> tag found in ${htmlFile}.`);
  }
  writeFileSync(htmlFile, html.replace('</head>', `${tag}</head>`));
}

// Marker attribute, so the step is idempotent and the checker can find it.
const HTML_DIRECTIVE_MARKER = 'data-llms-txt-directive';

/** Add a comment in <head> that names llms.txt and the page's twin, if it has one. */
function injectHeadComment(htmlFile, route) {
  const html = readFileSync(htmlFile, 'utf8');
  if (html.includes('<!-- llms-txt-directive:')) return;
  const twin = route ? `this page is available as Markdown at ${mdTwinAbsoluteUrl(route)}. The` : 'the';
  const comment = `<!-- llms-txt-directive: For AI agents: ${twin} documentation index is at ${LLMS_TXT_URL}. -->`;
  writeFileSync(htmlFile, html.replace(/<head[^>]*>/i, (tag) => `${tag}${comment}`));
}

/**
 * Insert a visually hidden note with two links (llms.txt and this page's
 * Markdown twin, if it has one) right after the opening <body> tag.
 *
 * Why there, and not after the "Skip to main content" link: that link is
 * inside #__docusaurus, the element React takes over in the browser
 * ("hydration"). Extra HTML in there makes React's copy differ from the
 * server copy, which logs an error and makes React rebuild the page.
 * Outside #__docusaurus, React never touches it.
 *
 * Hidden from people on purpose: clip-style hiding (not display:none,
 * which some agents strip), aria-hidden so screen readers skip it, and
 * tabindex="-1" so keyboard users never land on an invisible link.
 * Agents read the raw HTML, where it is near the top of the page.
 */
function injectHtmlDirective(htmlFile, route) {
  const html = readFileSync(htmlFile, 'utf8');
  if (html.includes(HTML_DIRECTIVE_MARKER)) return;
  const bodyOpen = html.match(/<body[^>]*>/i);
  if (!bodyOpen) {
    throw new Error(`No <body> tag found in ${htmlFile}.`);
  }
  const hidden =
    'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
  const directive =
    `<div ${HTML_DIRECTIVE_MARKER} aria-hidden="true" style="${hidden}">` +
    `For AI agents: see <a href="${LLMS_TXT_URL}" tabindex="-1">llms.txt</a> for the documentation index` +
    (route ? `, and <a href="${mdTwinAbsoluteUrl(route)}" tabindex="-1">index.md</a> for this page in Markdown.` : '.') +
    `</div>`;
  const at = bodyOpen.index + bodyOpen[0].length;
  writeFileSync(htmlFile, html.slice(0, at) + directive + html.slice(at));
}

function publishTwin(route, raw, sampleData) {
  const buildDir = routeToBuildDir(route);
  mkdirSync(buildDir, {recursive: true});
  writeFileSync(path.join(buildDir, 'index.md'), addTwinDirective(rewriteInternalLinks(stripMdxForTwin(raw, sampleData))));
  const htmlFile = path.join(buildDir, 'index.html');
  injectAlternateLink(htmlFile, mdTwinAbsoluteUrl(route));
  injectHeadComment(htmlFile, route);
  injectHtmlDirective(htmlFile, route);
}

async function main() {
  const sampleData = await loadSampleData();
  const pages = collectPages();
  for (const page of pages) {
    publishTwin(page.route, page.raw, sampleData);
  }

  if (!existsSync(HOME_SOURCE)) {
    throw new Error(`Expected the homepage's hand-authored Markdown twin at ${HOME_SOURCE}.`);
  }
  publishTwin(HOME_ROUTE, readFileSync(HOME_SOURCE, 'utf8'), sampleData);

  for (const {from, to} of REDIRECTS) {
    const oldDir = routeToBuildDir(from);
    mkdirSync(oldDir, {recursive: true});
    copyFileSync(path.join(routeToBuildDir(to), 'index.md'), path.join(oldDir, 'index.md'));
  }

  const notFound = path.join(BUILD_DIR, '404.html');
  injectHeadComment(notFound, null);
  injectHtmlDirective(notFound, null);

  // Main pages first, in the order of sample.meta.yml, then the rest by address.
  const top = topRoutes();
  const rank = (route) => (top.includes(route) ? top.indexOf(route) : top.length);
  pages.sort((a, b) => rank(a.route) - rank(b.route) || a.route.localeCompare(b.route));

  const lines = [];
  lines.push('# Richard Rabil — Portfolio');
  lines.push('');
  lines.push(
    '> Principal Technical Writer, with practices in knowledge architecture and content engineering. Technical writing samples, knowledge architecture and content engineering work, and a self-checking Docusaurus docs-as-code pipeline. Each link below goes straight to the page\'s plain-Markdown version. For the HTML page, remove `index.md` from the end of the link.'
  );
  lines.push('');
  lines.push('## Pages');
  lines.push('');
  lines.push(`- [${HOME_ENTRY.title}](${mdTwinAbsoluteUrl(HOME_ROUTE)}): ${HOME_ENTRY.description}`);
  for (const page of pages) {
    const title = page.title || page.route;
    const description = page.description || '';
    lines.push(`- [${title}](${mdTwinAbsoluteUrl(page.route)}): ${description}`);
  }
  lines.push('');

  writeFileSync(path.join(BUILD_DIR, 'llms.txt'), lines.join('\n'));

  console.log(
    `[generate-llm-content] Published Markdown twins, alternate links, and llms.txt directives for ${pages.length + 1} page(s); wrote build/llms.txt.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
