#!/usr/bin/env node
/**
 * Check: every published HTML page built from a Markdown source has a
 * matching Markdown twin (<route>/index.md) and an
 * `<link rel="alternate" type="text/markdown">` tag pointing at it.
 *
 * It also checks the two llms.txt directives that help agents find the
 * site index: a hidden note (with a link to llms.txt) at the top of each
 * HTML page's <body>, and the TWIN_DIRECTIVE line at the top of each
 * twin. And it checks that no twin still has a root-relative link to a
 * page, such as `](/about)`, outside code (those should be absolute),
 * and that no twin still has MDX/JSX site code (imports, components,
 * className, require()) outside code, so copied Markdown is plain.
 *
 * Moved pages: each old address in scripts/lib/redirects.mjs must have both
 * its forwarding page and a copy of the new page's twin.
 *
 * Run against a completed `build/` (i.e. after `npm run build`, which
 * also runs the `postbuild` generator at scripts/generate-llm-content.mjs
 * that this check verifies).
 *
 * The homepage is handled as a separate, simpler assertion below: it has
 * no Markdown source page (index.js is hand-written React, not generated
 * from Markdown), so it can't be walked the same way as the rest of
 * docs/ and src/pages/. Its twin, src/pages/home.md, is hand-authored —
 * this check just confirms build/index.md and its alternate-link tag
 * exist, the same as it would for a generated page. This split is
 * intentional, not an oversight: see AGENTS.md "Machine-readable content
 * layer" and scripts/generate-llm-content.mjs's own header comment.
 */

import {readFileSync} from 'node:fs';
import path from 'node:path';
import {
  BUILD_DIR,
  HOME_ROUTE,
  LLMS_TXT_URL,
  TWIN_DIRECTIVE,
  collectPages,
  findMdxLeftovers,
  rewriteInternalLinks,
  existsSync,
  mdTwinAbsoluteUrl,
  routeToBuildDir,
} from '../../scripts/lib/pages.mjs';
import {REDIRECTS} from '../../scripts/lib/redirects.mjs';

function checkRoute(route, label, failures) {
  const buildDir = routeToBuildDir(route);
  const htmlFile = path.join(buildDir, 'index.html');
  const mdFile = path.join(buildDir, 'index.md');

  if (!existsSync(htmlFile)) {
    failures.push(`${label}: expected built HTML at ${path.relative(BUILD_DIR, htmlFile)} but it's missing.`);
    return;
  }
  if (!existsSync(mdFile)) {
    failures.push(`${label}: missing Markdown twin at ${path.relative(BUILD_DIR, mdFile)}.`);
    return;
  }
  const html = readFileSync(htmlFile, 'utf8');
  const expectedTag = `<link rel="alternate" type="text/markdown" href="${mdTwinAbsoluteUrl(route)}">`;
  if (!html.includes(expectedTag)) {
    failures.push(`${label}: ${path.relative(BUILD_DIR, htmlFile)} is missing the tag ${expectedTag}`);
  }
  const directive = html.match(/<body[^>]*>\s*<div data-llms-txt-directive[^>]*>([\s\S]*?)<\/div>/i);
  if (!directive || !directive[1].includes(`href="${LLMS_TXT_URL}"`)) {
    failures.push(`${label}: ${path.relative(BUILD_DIR, htmlFile)} is missing the hidden llms.txt directive at the top of <body>.`);
  }
  const md = readFileSync(mdFile, 'utf8');
  if (!md.includes(TWIN_DIRECTIVE)) {
    failures.push(`${label}: ${path.relative(BUILD_DIR, mdFile)} is missing the llms.txt directive line.`);
  }
  if (rewriteInternalLinks(md) !== md) {
    failures.push(`${label}: ${path.relative(BUILD_DIR, mdFile)} still has root-relative page links (e.g. \`](/about)\`).`);
  }
  for (const {line, text} of findMdxLeftovers(md)) {
    failures.push(`${label}: ${path.relative(BUILD_DIR, mdFile)} line ${line} still has MDX/JSX site code: ${text}`);
  }
}

function main() {
  if (!existsSync(BUILD_DIR)) {
    console.error(`[md-twin-checker] build/ not found — run \`npm run build\` first.`);
    process.exit(1);
  }

  const failures = [];
  const pages = collectPages();
  for (const page of pages) {
    checkRoute(page.route, `Page ${page.route}`, failures);
  }
  checkRoute(HOME_ROUTE, 'Homepage', failures);

  for (const {from, to} of REDIRECTS) {
    const oldDir = routeToBuildDir(from);
    if (!existsSync(path.join(oldDir, 'index.html'))) {
      failures.push(`Old address ${from}: missing its forwarding page.`);
    }
    const oldTwin = path.join(oldDir, 'index.md');
    const newTwin = path.join(routeToBuildDir(to), 'index.md');
    if (!existsSync(oldTwin) || !existsSync(newTwin) || readFileSync(oldTwin, 'utf8') !== readFileSync(newTwin, 'utf8')) {
      failures.push(`Old address ${from}: missing an up-to-date copy of the Markdown twin of ${to}.`);
    }
  }

  const checkedCount = pages.length + 1;
  if (failures.length > 0) {
    console.error(`[md-twin-checker] FAIL — ${failures.length} of ${checkedCount} page(s) missing a Markdown twin:\n`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
  }

  console.log(`[md-twin-checker] PASS — all ${checkedCount} page(s) have a Markdown twin, alternate-link tag, and llms.txt directives.`);
}

main();
